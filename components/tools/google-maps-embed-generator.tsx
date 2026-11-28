"use client";

import { useRef, useState, type FormEvent } from "react";
import { CopyButton, Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";

type ToolStatus = { tone: "success" | "error"; message: string } | null;
type InvalidField = "source" | "title" | "height" | null;
type EmbedResult = { src: string; markup: string; title: string; height: number };

const primaryButtonClass = "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";
const secondaryButtonClass = "inline-flex min-h-11 items-center justify-center rounded-full border border-teal-900 bg-white px-5 py-2.5 text-sm font-semibold text-teal-900 transition hover:bg-mint-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function parseEmbedSource(value: string) {
  const input = value.trim();
  if (!input) throw new Error("Paste a Google Maps embed iframe or its /maps/embed URL.");
  if (input.length > 30_000) throw new Error("The embed input is too long. Copy the iframe again from Google Maps → Share → Embed a map.");

  let candidate = input;
  if (/<iframe[\s>]/i.test(input)) {
    const parsedDocument = new DOMParser().parseFromString(input, "text/html");
    const frames = parsedDocument.querySelectorAll("iframe");
    if (frames.length !== 1) throw new Error("Paste one Google Maps iframe at a time.");
    candidate = frames[0].getAttribute("src")?.trim() ?? "";
  }

  let source: URL;
  try {
    source = new URL(candidate);
  } catch {
    throw new Error("The iframe src must be a complete HTTPS Google Maps /maps/embed URL.");
  }

  if (source.protocol !== "https:" || source.username || source.password || source.port) {
    throw new Error("Use an HTTPS Google Maps embed URL without embedded credentials or a custom port.");
  }
  if (source.hostname !== "www.google.com" && source.hostname !== "google.com") {
    throw new Error("Only Google’s www.google.com/maps/embed URL is supported. Ordinary share links cannot be converted into an embed here.");
  }
  if (source.pathname !== "/maps/embed" && source.pathname !== "/maps/embed/") {
    if (source.pathname.startsWith("/maps/embed/v1")) {
      throw new Error("Maps Embed API /embed/v1 URLs require an API key and are not supported by this no-key formatter.");
    }
    throw new Error("Use the /maps/embed URL created by Google Maps → Share → Embed a map. Ordinary place or share URLs are not supported.");
  }

  const parameters = source.searchParams.getAll("pb");
  if (parameters.length !== 1 || !parameters[0].trim()) {
    throw new Error("The /maps/embed URL must contain exactly one non-empty pb parameter copied from Google’s embed code.");
  }

  const cleanSource = new URL("https://www.google.com/maps/embed");
  cleanSource.searchParams.set("pb", parameters[0]);
  if (cleanSource.href.length > 20_000) throw new Error("The normalised embed URL is too long to use safely.");
  return cleanSource.href;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmbedMarkup(src: string, title: string, height: number) {
  return `<div style="position: relative; width: 100%; height: ${height}px; overflow: hidden;">
  <iframe
    src="${escapeHtml(src)}"
    title="${escapeHtml(title)}"
    width="100%"
    height="${height}"
    style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;"
    loading="lazy"
    referrerpolicy="no-referrer-when-downgrade"
    allowfullscreen
  ></iframe>
</div>`;
}

function validateGeneratedEmbed(markup: string, expected: EmbedResult) {
  const parsedDocument = new DOMParser().parseFromString(markup, "text/html");
  const frames = parsedDocument.querySelectorAll("iframe");
  if (frames.length !== 1) throw new Error("The generated markup did not contain exactly one iframe.");

  const frame = frames[0];
  const validatedSource = parseEmbedSource(frame.getAttribute("src") ?? "");
  if (validatedSource !== expected.src) throw new Error("The generated iframe URL did not pass the embed check.");
  if (frame.getAttribute("title") !== expected.title) throw new Error("The generated iframe title did not pass the accessibility check.");
  if (frame.getAttribute("loading") !== "lazy" || !frame.hasAttribute("allowfullscreen")) {
    throw new Error("The generated iframe is missing its lazy-loading or fullscreen setting.");
  }

  const wrapper = parsedDocument.querySelector("div");
  if (!wrapper?.getAttribute("style")?.includes(`height: ${expected.height}px`)) {
    throw new Error("The generated wrapper height did not pass validation.");
  }
}

export function GoogleMapsEmbedGenerator() {
  const [input, setInput] = useState("");
  const [title, setTitle] = useState("");
  const [height, setHeight] = useState(400);
  const [result, setResult] = useState<EmbedResult | null>(null);
  const [preview, setPreview] = useState<EmbedResult | null>(null);
  const [status, setStatus] = useState<ToolStatus>(null);
  const [invalidField, setInvalidField] = useState<InvalidField>(null);
  const sourceRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const heightRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLElement>(null);
  const previewButtonRef = useRef<HTMLButtonElement>(null);

  function resetOutput() {
    setResult(null);
    setPreview(null);
    setStatus(null);
    setInvalidField(null);
  }

  function updateInput(value: string) {
    setInput(value);
    resetOutput();
  }

  function updateTitle(value: string) {
    setTitle(value);
    resetOutput();
  }

  function updateHeight(value: number) {
    setHeight(value);
    resetOutput();
  }

  function showError(field: InvalidField, message: string) {
    setResult(null);
    setPreview(null);
    setInvalidField(field);
    setStatus({ tone: "error", message });
    window.requestAnimationFrame(() => {
      if (field === "title") titleRef.current?.focus();
      else if (field === "height") heightRef.current?.focus();
      else sourceRef.current?.focus();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    let src: string;
    try {
      src = parseEmbedSource(input);
    } catch (error) {
      showError("source", error instanceof Error ? error.message : "The Google Maps embed URL could not be checked.");
      return;
    }

    const nextTitle = title.trim();
    if (nextTitle.length < 3 || nextTitle.length > 120 || /[\u0000-\u001F\u007F]/.test(nextTitle)) {
      showError("title", "Enter a specific iframe title of 3–120 characters without line breaks or control characters.");
      return;
    }
    if (!Number.isInteger(height) || height < 200 || height > 600 || height % 20 !== 0) {
      showError("height", "Choose a map height from 200px to 600px in 20px steps.");
      return;
    }

    const nextResult: EmbedResult = { src, title: nextTitle, height, markup: buildEmbedMarkup(src, nextTitle, height) };
    try {
      validateGeneratedEmbed(nextResult.markup, nextResult);
    } catch (error) {
      showError(null, error instanceof Error ? error.message : "The generated iframe failed validation.");
      return;
    }

    setResult(nextResult);
    setPreview(null);
    setInvalidField(null);
    setStatus({ tone: "success", message: "Embed markup generated and re-validated locally. No Google content has loaded in the preview." });
    window.requestAnimationFrame(() => resultRef.current?.focus());
  }

  function openPreview() {
    if (!result) return;
    setPreview(result);
    window.requestAnimationFrame(() => previewRef.current?.focus());
  }

  function closePreview() {
    setPreview(null);
    window.requestAnimationFrame(() => previewButtonRef.current?.focus());
  }

  const invalidDescription = invalidField === "title" ? "maps-embed-help maps-embed-status" : "maps-embed-help";

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Reshape an existing Google embed</h3>
        <p className="mt-2 text-sm leading-6 text-body">In Google Maps, choose <strong className="font-semibold text-ink">Share → Embed a map</strong>, then copy the iframe or its src. This formatter does not search for a business, create a Place ID, or generate an API-key URL.</p>

        <div className="mt-7 space-y-5">
          <Field label="Google Maps embed iframe or /maps/embed URL (required)" hint="Paste the complete iframe, or the src URL containing the pb parameter. Ordinary share links and /embed/v1 API URLs are rejected.">
            <textarea
              ref={sourceRef}
              id="maps-embed-source"
              className="field min-h-36 resize-y font-mono text-sm"
              value={input}
              onChange={(event) => updateInput(event.currentTarget.value)}
              placeholder={'[FILL IN: paste the Google Maps embed iframe or /maps/embed URL]'}
              rows={5}
              maxLength={30_000}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              required
              aria-invalid={invalidField === "source" || undefined}
              aria-describedby="maps-embed-help maps-embed-status"
            />
          </Field>
          <p id="maps-embed-help" className="-mt-3 text-xs leading-5 text-body">Only the pb value is retained from the URL; extra query parameters are removed before the generated iframe is validated.</p>

          <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
            <Field label="Accessible iframe title (required)" hint="Describe the map for screen-reader users, for example “Map showing our public Lahore location.”">
              <input
                ref={titleRef}
                id="maps-embed-title"
                className="field"
                type="text"
                value={title}
                onChange={(event) => updateTitle(event.currentTarget.value)}
                placeholder="[FILL IN: public location shown on the map]"
                maxLength={120}
                required
                aria-invalid={invalidField === "title" || undefined}
                aria-describedby={invalidDescription}
              />
            </Field>

            <div>
              <label htmlFor="maps-embed-height" className="field-label">Map height</label>
              <input
                ref={heightRef}
                id="maps-embed-height"
                type="range"
                min={200}
                max={600}
                step={20}
                value={height}
                onChange={(event) => updateHeight(Number(event.currentTarget.value))}
                aria-invalid={invalidField === "height" || undefined}
                aria-describedby="maps-embed-height-help"
                className="mt-3 w-full accent-teal-700"
              />
              <output htmlFor="maps-embed-height" className="mt-2 block font-mono text-sm font-semibold text-teal-900">{height}px</output>
              <p id="maps-embed-height-help" className="mt-2 text-xs leading-5 text-body">200–600px, in 20px steps.</p>
            </div>
          </div>
        </div>

        <button type="submit" className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>Generate iframe code</button>

        {status && (
          <div id="maps-embed-status">
            <StatusMessage tone={status.tone}>{status.message}</StatusMessage>
          </div>
        )}
      </form>

      {result && (
        <section ref={resultRef} tabIndex={-1} aria-label="Generated responsive Google Maps embed" className="mt-8 scroll-mt-6 rounded-[22px]">
          <ResultPanel title="Responsive iframe HTML" actions={<CopyButton text={result.markup} label="Copy iframe code" />}>
            <Field label="Generated HTML snippet">
              <textarea id="maps-embed-output" className="field min-h-80 resize-y font-mono text-xs" value={result.markup} readOnly rows={16} spellCheck={false} />
            </Field>
            <p className="mt-3 text-xs leading-5 text-body">This is HTML, not React JSX. The wrapper follows its container width; the selected height stays fixed.</p>
            <button ref={previewButtonRef} type="button" onClick={openPreview} className={`${secondaryButtonClass} mt-5`}>Load third-party preview</button>
            <p className="mt-3 text-xs leading-5 text-body">The preview is opt-in. Clicking it makes a request to Google; generating code alone does not load the map.</p>
          </ResultPanel>
        </section>
      )}

      {preview && (
        <section ref={previewRef} tabIndex={-1} aria-label="Third-party Google Maps preview" className="mt-8 scroll-mt-6 rounded-[22px] border border-line bg-card p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold text-ink">Google Maps preview</h3>
            <button type="button" onClick={closePreview} className={secondaryButtonClass}>Close preview</button>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white" style={{ height: preview.height }}>
            <iframe
              src={preview.src}
              title={preview.title}
              width="100%"
              height={preview.height}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          <p className="mt-4 text-xs leading-5 text-body">Google controls this embedded content and may receive request data such as the visitor’s IP address, device information and referring page. Cookies and further requests may depend on browser and Google settings. The map may also be blocked by browser privacy controls.</p>
        </section>
      )}

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">Privacy and before-publishing checks</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-body">
          <li>Confirm the map shows the correct public location. Do not publish a private address merely to fill space.</li>
          <li>Loading the published iframe creates a third-party connection to Google. Review your privacy notice, cookie/consent needs and Content Security Policy.</li>
          <li>Test keyboard access, the iframe title, mobile layout and reduced-data behaviour in the staged page.</li>
          <li>This code does not verify profile ownership, Google eligibility, search visibility or rankings, and Google can change embed availability.</li>
        </ul>
      </div>
    </div>
  );
}
