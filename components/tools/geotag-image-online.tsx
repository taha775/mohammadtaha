"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { ResultPanel, StatusMessage } from "@/components/tools/primitives";
import {
  binaryStringToBytes,
  decodeImage,
  fileToJpegBinary,
  formatCoordinate,
  formatFileSize,
  outputFileName,
  parseDecimalCoordinate,
  readGpsCoordinates,
  validateJpegFile,
  writeGpsExif,
  type Coordinates,
} from "@/lib/tools/images";

type ToolStatus = "idle" | "loading" | "success" | "error";
type JpegInfo = { width: number; height: number };
type GeoResult = {
  url: string;
  fileName: string;
  size: number;
  width: number;
  height: number;
  coordinates: Coordinates;
  warning: string | null;
};
type CoordinateErrors = { latitude?: string; longitude?: string };

const initialMessage = "Choose a JPEG and enter signed decimal coordinates. Nothing is uploaded, and the original file stays unchanged.";

export function GeotagImageOnline() {
  const [file, setFile] = useState<File | null>(null);
  const [jpegInfo, setJpegInfo] = useState<JpegInfo | null>(null);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [coordinateErrors, setCoordinateErrors] = useState<CoordinateErrors>({});
  const [existingGps, setExistingGps] = useState<Coordinates | null>(null);
  const [result, setResult] = useState<GeoResult | null>(null);
  const [status, setStatus] = useState<ToolStatus>("idle");
  const [message, setMessage] = useState(initialMessage);
  const mountedRef = useRef(false);
  const operationRef = useRef(0);
  const resultUrlRef = useRef<string | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      operationRef.current += 1;
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  function clearResult() {
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
    setResult(null);
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!selectedFile) return;

    const operation = ++operationRef.current;
    clearResult();
    setExistingGps(null);
    setFile(null);
    setJpegInfo(null);
    setCoordinateErrors({});
    setStatus("loading");
    setMessage("Checking that this is a valid JPEG…");

    try {
      const info = await validateJpegFile(selectedFile);
      if (!mountedRef.current || operation !== operationRef.current) return;
      setFile(selectedFile);
      setJpegInfo(info);
      setStatus("idle");
      setMessage(`${selectedFile.name} is ready (${info.width} × ${info.height}px). Enter coordinates or read its existing GPS metadata.`);
    } catch (error) {
      if (!mountedRef.current || operation !== operationRef.current) return;
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The JPEG could not be checked. Choose another file.");
    }
  }

  function updateCoordinate(axis: "latitude" | "longitude", value: string) {
    if (axis === "latitude") setLatitude(value);
    else setLongitude(value);
    setCoordinateErrors((current) => ({ ...current, [axis]: undefined }));
    if (result) clearResult();
    if (status === "success") {
      setStatus("idle");
      setMessage(file ? "Coordinates changed. Write and read back a new JPEG copy before downloading." : initialMessage);
    }
  }

  function removeImage() {
    operationRef.current += 1;
    clearResult();
    setExistingGps(null);
    setFile(null);
    setJpegInfo(null);
    setCoordinateErrors({});
    setStatus("idle");
    setMessage(initialMessage);
  }

  function validateCoordinates(): Coordinates | null {
    const errors: CoordinateErrors = {};
    let parsedLatitude = 0;
    let parsedLongitude = 0;

    try {
      parsedLatitude = parseDecimalCoordinate(latitude, "Latitude");
    } catch (error) {
      errors.latitude = error instanceof Error ? error.message : "Enter a valid latitude.";
    }
    try {
      parsedLongitude = parseDecimalCoordinate(longitude, "Longitude");
    } catch (error) {
      errors.longitude = error instanceof Error ? error.message : "Enter a valid longitude.";
    }

    setCoordinateErrors(errors);
    if (errors.latitude || errors.longitude) {
      setStatus("error");
      setMessage("Check the coordinate fields. Latitude ranges from -90 to 90 and longitude from -180 to 180.");
      return null;
    }

    return { latitude: parsedLatitude, longitude: parsedLongitude };
  }

  async function readExistingGps() {
    if (!file || status === "loading") return;

    const operation = ++operationRef.current;
    clearResult();
    setExistingGps(null);
    setStatus("loading");
    setMessage("Reading GPS metadata from the original JPEG…");

    try {
      const jpegBinary = await fileToJpegBinary(file);
      const coordinates = readGpsCoordinates(jpegBinary);
      if (!mountedRef.current || operation !== operationRef.current) return;
      if (coordinates) {
        setExistingGps(coordinates);
        setStatus("success");
        setMessage(`Existing GPS read: ${formatCoordinate(coordinates.latitude)}, ${formatCoordinate(coordinates.longitude)}.`);
      } else {
        setStatus("success");
        setMessage("No readable GPS coordinates were found in this JPEG. You can still write a new GPS copy.");
      }
    } catch {
      if (!mountedRef.current || operation !== operationRef.current) return;
      setStatus("error");
      setMessage("Existing GPS could not be read. The JPEG may contain malformed EXIF; you can still try writing a new GPS copy.");
    }
  }

  async function writeGeotaggedCopy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || !jpegInfo || status === "loading") return;

    const coordinates = validateCoordinates();
    if (!coordinates) return;

    const operation = ++operationRef.current;
    clearResult();
    setExistingGps(null);
    setStatus("loading");
    setMessage("Writing GPS EXIF, then reading the coordinates back from the new JPEG…");

    try {
      const jpegBinary = await fileToJpegBinary(file);
      const updated = writeGpsExif(jpegBinary, coordinates.latitude, coordinates.longitude);
      const bytes = binaryStringToBytes(updated.binary);
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "image/jpeg" });
      const decoded = await decodeImage(blob);
      const dimensions = { width: decoded.width, height: decoded.height };
      decoded.release();

      const url = URL.createObjectURL(blob);
      if (!mountedRef.current || operation !== operationRef.current) {
        URL.revokeObjectURL(url);
        return;
      }

      resultUrlRef.current = url;
      setResult({
        url,
        fileName: outputFileName(file.name, "geotagged.jpg"),
        size: blob.size,
        width: dimensions.width,
        height: dimensions.height,
        coordinates: updated.coordinates,
        warning: updated.warning,
      });
      setStatus("success");
      setMessage(`Separate JPEG created. Coordinates read back from the copy: ${formatCoordinate(updated.coordinates.latitude)}, ${formatCoordinate(updated.coordinates.longitude)}.`);
    } catch (error) {
      if (!mountedRef.current || operation !== operationRef.current) return;
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The geotagged JPEG could not be created. Try a freshly exported JPEG.");
    }
  }

  const processing = status === "loading";

  return (
    <div aria-busy={processing}>
      <div className="rounded-[24px] border border-line bg-card p-5 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-teal-700"><Icon name="map" className="size-5" /></span>
          <div>
            <h3 className="text-lg font-semibold text-ink">Write GPS into a separate JPEG</h3>
            <p className="mt-2 text-sm leading-7 text-body">The JPEG image data is not redrawn. GPS EXIF is inserted into a copy, read back and checked against your coordinates before download.</p>
          </div>
        </div>

        <form className="mt-8 space-y-7" onSubmit={writeGeotaggedCopy} noValidate>
          <div>
            <label htmlFor="geotag-jpeg" className="field-label">Genuine JPEG image</label>
            <input
              id="geotag-jpeg"
              type="file"
              accept="image/jpeg,.jpg,.jpeg"
              onChange={handleFileChange}
              disabled={processing}
              aria-describedby="geotag-file-help"
              className="field file:mr-3 file:rounded-full file:border-0 file:bg-teal-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white disabled:cursor-not-allowed disabled:opacity-50"
            />
            <p id="geotag-file-help" className="mt-2 text-xs leading-5 text-body">JPEG only. PNG, WebP and files renamed to .jpg are rejected after checking the file signature and decoding the image.</p>
          </div>

          {file && jpegInfo && (
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="break-all text-sm font-semibold text-ink">{file.name}</p>
                <p className="mt-1 text-xs leading-5 text-body">JPEG · {jpegInfo.width} × {jpegInfo.height}px · {formatFileSize(file.size)}</p>
              </div>
              <button type="button" onClick={removeImage} disabled={processing} className="min-h-11 shrink-0 rounded-full border border-line px-4 text-sm font-semibold text-teal-800 transition hover:border-teal-600 hover:bg-mint-50 disabled:cursor-not-allowed disabled:opacity-40">Remove image</button>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="geotag-latitude" className="field-label">Latitude</label>
              <input
                id="geotag-latitude"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                required
                value={latitude}
                onChange={(event) => updateCoordinate("latitude", event.currentTarget.value)}
                disabled={processing}
                aria-invalid={Boolean(coordinateErrors.latitude)}
                aria-describedby={coordinateErrors.latitude ? "geotag-latitude-help geotag-latitude-error" : "geotag-latitude-help"}
                className="field disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p id="geotag-latitude-help" className="mt-2 text-xs leading-5 text-body">Signed decimal from -90 to 90. North is positive; south is negative.</p>
              {coordinateErrors.latitude && <p id="geotag-latitude-error" className="mt-2 text-xs leading-5 text-red-800">{coordinateErrors.latitude}</p>}
            </div>
            <div>
              <label htmlFor="geotag-longitude" className="field-label">Longitude</label>
              <input
                id="geotag-longitude"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                required
                value={longitude}
                onChange={(event) => updateCoordinate("longitude", event.currentTarget.value)}
                disabled={processing}
                aria-invalid={Boolean(coordinateErrors.longitude)}
                aria-describedby={coordinateErrors.longitude ? "geotag-longitude-help geotag-longitude-error" : "geotag-longitude-help"}
                className="field disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p id="geotag-longitude-help" className="mt-2 text-xs leading-5 text-body">Signed decimal from -180 to 180. East is positive; west is negative.</p>
              {coordinateErrors.longitude && <p id="geotag-longitude-error" className="mt-2 text-xs leading-5 text-red-800">{coordinateErrors.longitude}</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="text-sm font-semibold text-ink">Metadata and location checks</h3>
            <ul className="mt-3 space-y-2 text-xs leading-5 text-body">
              <li>Readable existing EXIF is retained where possible; use the EXIF remover first if you need a clean metadata set.</li>
              <li>The read-back check confirms stored coordinates, not the real-world accuracy of the location.</li>
              <li>Do not expose a private address or misrepresent a location. GPS metadata does not verify a Google Business Profile or guarantee search visibility.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="submit" disabled={!file || !jpegInfo || processing} aria-busy={processing} className="gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold text-[#062f2b] transition disabled:cursor-not-allowed disabled:opacity-40">
              {processing ? "Writing and checking…" : "Write GPS and check copy"}
            </button>
            <button type="button" onClick={readExistingGps} disabled={!file || processing} className="inline-flex min-h-12 items-center justify-center rounded-full border border-teal-900 px-6 py-3 text-[15px] font-semibold text-teal-900 transition hover:bg-mint-50 disabled:cursor-not-allowed disabled:opacity-40">
              {processing ? "Processing JPEG…" : "Read existing GPS"}
            </button>
          </div>
        </form>
      </div>

      <StatusMessage tone={status === "error" ? "error" : status === "success" ? "success" : "neutral"}>{message}</StatusMessage>

      {existingGps && (
        <ResultPanel title="GPS read from the original">
          <dl className="grid gap-5 sm:grid-cols-2">
            <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Latitude</dt><dd className="mt-1 font-mono text-lg text-ink">{formatCoordinate(existingGps.latitude)}</dd></div>
            <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Longitude</dt><dd className="mt-1 font-mono text-lg text-ink">{formatCoordinate(existingGps.longitude)}</dd></div>
          </dl>
          <p className="mt-5 text-xs leading-5 text-body">These values came from the selected file. No map lookup or external location verification was performed.</p>
        </ResultPanel>
      )}

      {result && (
        <ResultPanel
          title="Geotagged copy ready"
          actions={
            <a href={result.url} download={result.fileName} className="gradient-cta inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-[#062f2b] transition">
              Download JPEG
            </a>
          }
        >
          <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line bg-card">
              <Image src={result.url} alt="Preview of the separate geotagged JPEG copy" fill sizes="(max-width: 768px) 100vw, 640px" unoptimized className="object-contain" />
            </div>
            <div>
              <dl className="space-y-4 text-sm">
                <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">File</dt><dd className="mt-1 break-all font-medium text-ink">{result.fileName}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Latitude read back</dt><dd className="mt-1 font-mono text-ink">{formatCoordinate(result.coordinates.latitude)}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Longitude read back</dt><dd className="mt-1 font-mono text-ink">{formatCoordinate(result.coordinates.longitude)}</dd></div>
                <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Output size</dt><dd className="mt-1 text-ink">{formatFileSize(result.size)}</dd></div>
              </dl>
              {result.warning && <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">{result.warning}</p>}
              <p className="mt-5 text-xs leading-5 text-body">The original JPEG is unchanged. This check confirms the metadata stored in the copy, not the accuracy of the real-world location.</p>
            </div>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}
