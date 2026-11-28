"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { ResultPanel, StatusMessage } from "@/components/tools/primitives";
import {
  MAX_IMAGE_MEGAPIXELS,
  canvasToEncodedBlob,
  decodeImage,
  formatFileSize,
  outputFileName,
  validateRemoverImage,
  type ImageOutputFormat,
} from "@/lib/tools/images";

type ToolStatus = "idle" | "loading" | "success" | "error";
type ImageInfo = { kind: "jpeg" | "png"; width: number; height: number };
type CleanResult = {
  url: string;
  fileName: string;
  format: ImageOutputFormat;
  width: number;
  height: number;
  size: number;
};

const initialMessage = "Choose a JPEG or PNG to begin. Your image stays in this browser tab and is never uploaded.";

export function ExifDataRemover() {
  const [file, setFile] = useState<File | null>(null);
  const [imageInfo, setImageInfo] = useState<ImageInfo | null>(null);
  const [outputFormat, setOutputFormat] = useState<ImageOutputFormat>("png");
  const [result, setResult] = useState<CleanResult | null>(null);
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
    setFile(null);
    setImageInfo(null);
    setStatus("loading");
    setMessage("Checking the file format and decoded image dimensions…");

    try {
      const info = await validateRemoverImage(selectedFile);
      if (!mountedRef.current || operation !== operationRef.current) return;
      setFile(selectedFile);
      setImageInfo(info);
      setStatus("idle");
      setMessage(`${selectedFile.name} is ready (${info.width} × ${info.height}px). Choose an output format, then create the clean copy.`);
    } catch (error) {
      if (!mountedRef.current || operation !== operationRef.current) return;
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The image could not be checked. Choose another JPEG or PNG.");
    }
  }

  function handleFormatChange(event: ChangeEvent<HTMLSelectElement>) {
    const format: ImageOutputFormat = event.currentTarget.value === "jpeg" ? "jpeg" : "png";
    setOutputFormat(format);
    clearResult();
    setStatus("idle");
    setMessage(file ? `Output changed to ${format.toUpperCase()}. Create a fresh copy to update the preview.` : initialMessage);
  }

  function removeImage() {
    operationRef.current += 1;
    clearResult();
    setFile(null);
    setImageInfo(null);
    setStatus("idle");
    setMessage(initialMessage);
  }

  async function createCleanCopy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || !imageInfo || status === "loading") return;

    const operation = ++operationRef.current;
    const format = outputFormat;
    clearResult();
    setStatus("loading");
    setMessage(`Decoding and redrawing the image as a fresh ${format.toUpperCase()} file…`);

    try {
      const decoded = await decodeImage(file);
      const canvas = document.createElement("canvas");
      try {
        const megapixels = (decoded.width * decoded.height) / 1_000_000;
        if (megapixels > MAX_IMAGE_MEGAPIXELS) {
          throw new Error(`This image is ${megapixels.toFixed(1)} megapixels. The limit is ${MAX_IMAGE_MEGAPIXELS} megapixels.`);
        }

        canvas.width = decoded.width;
        canvas.height = decoded.height;
        const context = canvas.getContext("2d", { alpha: format === "png" });
        if (!context) throw new Error("This browser could not create a canvas for the image.");
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        if (format === "jpeg") {
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(decoded.source, 0, 0, decoded.width, decoded.height);
        const blob = await canvasToEncodedBlob(canvas, format);

        const url = URL.createObjectURL(blob);
        if (!mountedRef.current || operation !== operationRef.current) {
          URL.revokeObjectURL(url);
          return;
        }

        resultUrlRef.current = url;
        setResult({
          url,
          fileName: outputFileName(file.name, `metadata-removed.${format === "jpeg" ? "jpg" : "png"}`),
          format,
          width: decoded.width,
          height: decoded.height,
          size: blob.size,
        });
        setStatus("success");
        setMessage(`Clean ${format.toUpperCase()} created (${formatFileSize(blob.size)}). Preview the separate copy below before downloading it.`);
      } finally {
        decoded.release();
        canvas.width = 0;
        canvas.height = 0;
      }
    } catch (error) {
      if (!mountedRef.current || operation !== operationRef.current) return;
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The clean copy could not be created. Try the other output format or a smaller image.");
    }
  }

  const processing = status === "loading";

  return (
    <div aria-busy={processing}>
      <div className="rounded-[24px] border border-line bg-card p-5 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-teal-700"><Icon name="shield" className="size-5" /></span>
          <div>
            <h3 className="text-lg font-semibold text-ink">Local metadata removal</h3>
            <p className="mt-2 text-sm leading-7 text-body">The image is decoded, redrawn to a canvas and encoded again. The new pixels contain no copied EXIF, GPS, XMP or comment metadata.</p>
          </div>
        </div>

        <form className="mt-8 space-y-7" onSubmit={createCleanCopy}>
          <div>
            <label htmlFor="exif-image" className="field-label">JPEG or PNG image</label>
            <input
              id="exif-image"
              type="file"
              accept="image/jpeg,image/png,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              disabled={processing}
              aria-describedby="exif-file-help"
              className="field file:mr-3 file:rounded-full file:border-0 file:bg-teal-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white disabled:cursor-not-allowed disabled:opacity-50"
            />
            <p id="exif-file-help" className="mt-2 text-xs leading-5 text-body">One image at a time. Images over {MAX_IMAGE_MEGAPIXELS} megapixels, measured after decoding, are rejected.</p>
          </div>

          {file && imageInfo && (
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="break-all text-sm font-semibold text-ink">{file.name}</p>
                <p className="mt-1 text-xs leading-5 text-body">{imageInfo.kind.toUpperCase()} · {imageInfo.width} × {imageInfo.height}px · {formatFileSize(file.size)}</p>
              </div>
              <button type="button" onClick={removeImage} disabled={processing} className="min-h-11 shrink-0 rounded-full border border-line px-4 text-sm font-semibold text-teal-800 transition hover:border-teal-600 hover:bg-mint-50 disabled:cursor-not-allowed disabled:opacity-40">Remove image</button>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="exif-output-format" className="field-label">Output format</label>
              <select id="exif-output-format" value={outputFormat} onChange={handleFormatChange} disabled={processing} className="field disabled:cursor-not-allowed disabled:opacity-50">
                <option value="png">PNG — preserves transparency</option>
                <option value="jpeg">JPEG — smaller, no transparency</option>
              </select>
              <p className="mt-2 text-xs leading-5 text-body">PNG is the default because JPEG cannot preserve transparent pixels.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <h4 className="text-sm font-semibold text-ink">Before you create the copy</h4>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-body">
                <li>JPEG is re-encoded at 92% quality, so fine detail can change.</li>
                <li>JPEG transparency becomes white; PNG keeps transparency.</li>
                <li>Visible faces, plates, documents and signs are not blurred.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" disabled={!file || !imageInfo || processing} aria-busy={processing} className="gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold text-[#062f2b] transition disabled:cursor-not-allowed disabled:opacity-40">
              {processing ? "Creating clean copy…" : "Create clean copy"}
            </button>
            <p className="text-xs leading-5 text-body">The original file is never changed.</p>
          </div>
        </form>
      </div>

      <StatusMessage tone={status === "error" ? "error" : status === "success" ? "success" : "neutral"}>{message}</StatusMessage>

      {result && (
        <ResultPanel
          title="Clean copy ready"
          actions={
            <a href={result.url} download={result.fileName} className="gradient-cta inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-[#062f2b] transition">
              Download {result.format.toUpperCase()}
            </a>
          }
        >
          <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line bg-card">
              <Image src={result.url} alt="Preview of the newly encoded image without copied metadata" fill sizes="(max-width: 768px) 100vw, 640px" unoptimized className="object-contain" />
            </div>
            <dl className="space-y-4 text-sm">
              <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">File</dt><dd className="mt-1 break-all font-medium text-ink">{result.fileName}</dd></div>
              <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Dimensions</dt><dd className="mt-1 text-ink">{result.width} × {result.height}px</dd></div>
              <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Output size</dt><dd className="mt-1 text-ink">{formatFileSize(result.size)}</dd></div>
              <div><dt className="text-xs font-semibold uppercase tracking-[0.12em] text-body">Metadata</dt><dd className="mt-1 text-ink">Fresh canvas encoding; source metadata not copied.</dd></div>
            </dl>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}
