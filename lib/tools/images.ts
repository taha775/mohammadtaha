import piexif from "piexifjs";

export const MAX_IMAGE_MEGAPIXELS = 40;

export type ImageKind = "jpeg" | "png";
export type ImageOutputFormat = "jpeg" | "png";
export type Coordinates = { latitude: number; longitude: number };
export type DecodedImage = {
  source: CanvasImageSource;
  width: number;
  height: number;
  release: () => void;
};

type ExifDict = ReturnType<typeof piexif.load>;
type DmsRational = [[number, number], [number, number], [number, number]];

export async function detectImageKind(file: Blob): Promise<ImageKind | null> {
  const header = new Uint8Array(await file.slice(0, 8).arrayBuffer());

  if (header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff) return "jpeg";
  if (
    header[0] === 0x89 &&
    header[1] === 0x50 &&
    header[2] === 0x4e &&
    header[3] === 0x47 &&
    header[4] === 0x0d &&
    header[5] === 0x0a &&
    header[6] === 0x1a &&
    header[7] === 0x0a
  ) {
    return "png";
  }

  return null;
}

export async function decodeImage(file: Blob): Promise<DecodedImage> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width > 0 && bitmap.height > 0) {
        let released = false;
        return {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          release: () => {
            if (!released) {
              bitmap.close();
              released = true;
            }
          },
        };
      }
      bitmap.close();
    } catch {
      // Some browsers do not support createImageBitmap for every valid image.
    }
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.decoding = "async";
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Image decoding failed."));
      image.src = objectUrl;
    });

    if (!image.naturalWidth || !image.naturalHeight) throw new Error("Image decoding failed.");
    let released = false;
    return {
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      release: () => {
        if (!released) {
          URL.revokeObjectURL(objectUrl);
          released = true;
        }
      },
    };
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

export async function validateRemoverImage(file: File): Promise<{ kind: ImageKind; width: number; height: number }> {
  if (!file.size) throw new Error("Choose a non-empty JPEG or PNG image.");

  const kind = await detectImageKind(file);
  if (!kind) throw new Error("Unsupported file. Choose a genuine JPEG or PNG image.");

  let decoded: DecodedImage;
  try {
    decoded = await decodeImage(file);
  } catch {
    throw new Error("This JPEG or PNG could not be decoded. Try exporting the image again.");
  }

  try {
    const megapixels = (decoded.width * decoded.height) / 1_000_000;
    if (megapixels > MAX_IMAGE_MEGAPIXELS) {
      throw new Error(`This image is ${megapixels.toFixed(1)} megapixels. The limit is ${MAX_IMAGE_MEGAPIXELS} megapixels.`);
    }
    return { kind, width: decoded.width, height: decoded.height };
  } finally {
    decoded.release();
  }
}

export async function validateJpegFile(file: File): Promise<{ width: number; height: number }> {
  if (!file.size) throw new Error("Choose a non-empty JPEG image.");
  if ((await detectImageKind(file)) !== "jpeg") {
    throw new Error("Unsupported file. Choose a genuine JPEG; PNG and WebP are not supported.");
  }

  let decoded: DecodedImage;
  try {
    decoded = await decodeImage(file);
  } catch {
    throw new Error("This file has a JPEG header but could not be decoded as a valid JPEG image.");
  }

  const dimensions = { width: decoded.width, height: decoded.height };
  decoded.release();
  return dimensions;
}

export function canvasToEncodedBlob(canvas: HTMLCanvasElement, format: ImageOutputFormat): Promise<Blob> {
  const mimeType = format === "jpeg" ? "image/jpeg" : "image/png";
  const quality = format === "jpeg" ? 0.92 : undefined;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.size === 0) {
          reject(new Error("The clean image could not be encoded. Try a smaller image or the other output format."));
          return;
        }
        if (blob.type !== mimeType) {
          reject(new Error("This browser could not encode the selected output format."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality,
    );
  });
}

export function bytesToBinaryString(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunks: string[] = [];
  const chunkSize = 0x8000;

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + chunkSize)));
  }

  return chunks.join("");
}

export function binaryStringToBytes(binary: string): Uint8Array {
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index) & 0xff;
  }
  return bytes;
}

export async function fileToJpegBinary(file: File): Promise<string> {
  return bytesToBinaryString(await file.arrayBuffer());
}

export function parseDecimalCoordinate(rawValue: string, axis: "Latitude" | "Longitude"): number {
  const value = rawValue.trim();
  const limit = axis === "Latitude" ? 90 : 180;
  const decimalPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;

  if (!decimalPattern.test(value)) {
    throw new Error(`Enter ${axis.toLowerCase()} as a decimal number from ${-limit} to ${limit}.`);
  }

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < -limit || parsed > limit) {
    throw new Error(`${axis} must be between ${-limit} and ${limit}.`);
  }

  return parsed;
}

function greatestCommonDivisor(first: number, second: number): number {
  let a = first;
  let b = second;
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a || 1;
}

function reducedRational(numerator: number, denominator: number): [number, number] {
  const divisor = greatestCommonDivisor(numerator, denominator);
  return [numerator / divisor, denominator / divisor];
}

export function decimalToDmsRational(value: number): DmsRational {
  if (!Number.isFinite(value)) throw new Error("GPS coordinates must be finite numbers.");

  const absolute = Math.abs(value);
  const totalMicroSeconds = Math.round(absolute * 3_600 * 1_000_000);
  const degrees = Math.floor(totalMicroSeconds / 3_600_000_000);
  const remainingAfterDegrees = totalMicroSeconds % 3_600_000_000;
  const minutes = Math.floor(remainingAfterDegrees / 60_000_000);
  const seconds = remainingAfterDegrees % 60_000_000;

  return [
    [degrees, 1],
    [minutes, 1],
    reducedRational(seconds, 1_000_000),
  ];
}

function rationalToNumber(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (!Array.isArray(value) || value.length !== 2) return null;

  const numerator = value[0];
  const denominator = value[1];
  if (typeof numerator !== "number" || typeof denominator !== "number") return null;
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;
  return numerator / denominator;
}

function dmsToDecimal(value: unknown, reference: unknown, limit: 90 | 180): number | null {
  if (!Array.isArray(value) || value.length !== 3) return null;
  if (reference !== "N" && reference !== "S" && reference !== "E" && reference !== "W") return null;
  if ((limit === 90 && (reference === "E" || reference === "W")) || (limit === 180 && (reference === "N" || reference === "S"))) {
    return null;
  }

  const parts = value.map(rationalToNumber);
  if (parts.some((part) => part === null)) return null;
  const [degrees, minutes, seconds] = parts as [number, number, number];
  if (degrees < 0 || degrees > limit || minutes < 0 || minutes >= 60 || seconds < 0 || seconds >= 60) return null;

  const decimal = degrees + minutes / 60 + seconds / 3_600;
  return reference === "S" || reference === "W" ? -decimal : decimal;
}

export function readGpsCoordinates(jpegBinary: string): Coordinates | null {
  const exif = piexif.load(jpegBinary);
  const gps = exif.GPS;
  if (!gps) return null;

  const latitude = dmsToDecimal(gps[piexif.GPSIFD.GPSLatitude], gps[piexif.GPSIFD.GPSLatitudeRef], 90);
  const longitude = dmsToDecimal(gps[piexif.GPSIFD.GPSLongitude], gps[piexif.GPSIFD.GPSLongitudeRef], 180);
  if (latitude === null || longitude === null) return null;
  return { latitude, longitude };
}

function loadReadableExif(jpegBinary: string): { exif: ExifDict; warning: string | null } {
  try {
    return { exif: piexif.load(jpegBinary), warning: null };
  } catch {
    try {
      const withoutExif = piexif.remove(jpegBinary);
      return {
        exif: piexif.load(withoutExif),
        warning: "Existing EXIF was malformed, so it could not be retained. New GPS metadata was still written.",
      };
    } catch {
      throw new Error("This JPEG has malformed metadata or file structure and could not be read safely.");
    }
  }
}

function essentialGps(gps: Record<number, unknown>): Record<number, unknown> {
  const result: Record<number, unknown> = {};
  for (const tag of [
    piexif.GPSIFD.GPSVersionID,
    piexif.GPSIFD.GPSLatitudeRef,
    piexif.GPSIFD.GPSLatitude,
    piexif.GPSIFD.GPSLongitudeRef,
    piexif.GPSIFD.GPSLongitude,
  ]) {
    if (tag in gps) result[tag] = gps[tag];
  }
  return result;
}

function dumpReadableExif(exif: ExifDict): { exifBinary: string; warning: string | null } {
  try {
    return { exifBinary: piexif.dump(exif), warning: null };
  } catch {
    if ("thumbnail" in exif) {
      const withoutThumbnail = { ...exif };
      delete withoutThumbnail.thumbnail;
      try {
        return {
          exifBinary: piexif.dump(withoutThumbnail),
          warning: "The embedded EXIF thumbnail could not be retained. Other readable EXIF was preserved.",
        };
      } catch {
        // Try a minimal GPS EXIF block below.
      }
    }
  }

  try {
    return {
      exifBinary: piexif.dump({
        "0th": {},
        Exif: {},
        GPS: essentialGps(exif.GPS ?? {}),
        Interop: {},
        "1st": {},
      }),
      warning: "Some existing EXIF could not be safely retained. A minimal GPS EXIF block was written instead.",
    };
  } catch {
    throw new Error("GPS metadata could not be encoded. Try a freshly exported JPEG without embedded metadata.");
  }
}

export function writeGpsExif(jpegBinary: string, latitude: number, longitude: number): {
  binary: string;
  coordinates: Coordinates;
  warning: string | null;
} {
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    throw new Error("Latitude must be between -90 and 90.");
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new Error("Longitude must be between -180 and 180.");
  }

  const loaded = loadReadableExif(jpegBinary);
  const gps = {
    ...(loaded.exif.GPS ?? {}),
    [piexif.GPSIFD.GPSVersionID]: [2, 3, 0, 0],
    [piexif.GPSIFD.GPSLatitudeRef]: latitude < 0 ? "S" : "N",
    [piexif.GPSIFD.GPSLatitude]: decimalToDmsRational(latitude),
    [piexif.GPSIFD.GPSLongitudeRef]: longitude < 0 ? "W" : "E",
    [piexif.GPSIFD.GPSLongitude]: decimalToDmsRational(longitude),
  };
  const dumped = dumpReadableExif({ ...loaded.exif, GPS: gps });

  let output: string;
  try {
    output = piexif.insert(dumped.exifBinary, jpegBinary);
  } catch {
    throw new Error("This JPEG could not be updated. Its file structure may be damaged.");
  }

  const readBack = readGpsCoordinates(output);
  if (
    !readBack ||
    Math.abs(readBack.latitude - latitude) > 0.000001 ||
    Math.abs(readBack.longitude - longitude) > 0.000001
  ) {
    throw new Error("GPS read-back did not match the entered coordinates. Download was not prepared.");
  }

  return {
    binary: output,
    coordinates: readBack,
    warning: loaded.warning && dumped.warning ? `${loaded.warning} ${dumped.warning}` : loaded.warning ?? dumped.warning,
  };
}

export function formatCoordinate(value: number): string {
  return (Math.abs(value) < 0.0000005 ? 0 : value).toFixed(6);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function outputFileName(originalName: string, suffix: string): string {
  const base = originalName
    .replace(/\.(?:jpe?g|png)$/i, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 80);
  return `${base || "image"}-${suffix}`;
}
