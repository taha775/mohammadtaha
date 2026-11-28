"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CopyButton, Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";
import { parseReviewDestination } from "@/lib/tools/google-review";

type ToolStatus = { tone: "neutral" | "success" | "error"; message: string } | null;
type QrResult = { dataUrl: string; size: number; destinationUrl: string };

const primaryButtonClass = "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

export function GoogleReviewQrCodeGenerator() {
  const [input, setInput] = useState("");
  const [size, setSize] = useState(1024);
  const [result, setResult] = useState<QrResult | null>(null);
  const [status, setStatus] = useState<ToolStatus>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const operationRef = useRef(0);

  useEffect(() => () => {
    operationRef.current += 1;
  }, []);

  function clearOutput(message: string | null = null) {
    operationRef.current += 1;
    setResult(null);
    setStatus(message ? { tone: "neutral", message } : null);
  }

  function updateInput(value: string) {
    setInput(value);
    clearOutput();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const operation = ++operationRef.current;
    setResult(null);

    let destinationUrl: string;
    try {
      destinationUrl = parseReviewDestination(input).url;
    } catch (error) {
      setStatus({ tone: "error", message: error instanceof Error ? error.message : "The review URL could not be checked." });
      window.requestAnimationFrame(() => inputRef.current?.focus());
      return;
    }

    setStatus({ tone: "neutral", message: "Creating the QR code locally in this browser tab…" });

    try {
      const QRCode = await import("qrcode");
      const dataUrl = await QRCode.toDataURL(destinationUrl, {
        width: size,
        margin: 2,
        errorCorrectionLevel: "M",
        color: { dark: "#0E3A37", light: "#FFFFFF" },
      });
      if (operation !== operationRef.current) return;
      if (!dataUrl.startsWith("data:image/png;base64,")) throw new Error("The QR encoder did not return a PNG.");

      setResult({ dataUrl, size, destinationUrl });
      setStatus({ tone: "success", message: `PNG QR created at ${size} × ${size}px. Test it with more than one phone before printing.` });
      window.requestAnimationFrame(() => resultRef.current?.focus());
    } catch {
      if (operation !== operationRef.current) return;
      setStatus({ tone: "error", message: "The QR code could not be generated. Check the review destination, try another supported size, or reload the page and try again." });
    }
  }

  return (
    <div aria-busy={status?.tone === "neutral"}>
      <form onSubmit={handleSubmit} noValidate className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Create a static review QR</h3>
        <p className="mt-2 text-sm leading-6 text-body">Use the official review link copied from Google Business Profile, or create a destination from a full Place ID with the <a href="/tools/google-review-link-generator" className="font-semibold text-teal-700 underline underline-offset-4">Google review link generator</a>. Ordinary Maps share links are rejected.</p>

        <div className="mt-7 grid gap-5 sm:grid-cols-[1fr_180px]">
          <Field label="Official Google review URL or full Place ID (required)" hint="Supported review URLs and Place IDs are checked locally; no Google lookup is made.">
            <input
              ref={inputRef}
              id="google-review-qr-input"
              className="field"
              type="text"
              inputMode="url"
              value={input}
              onChange={(event) => updateInput(event.currentTarget.value)}
              placeholder="[FILL IN: official Google review URL or full Place ID]"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              maxLength={2048}
              required
              disabled={status?.tone === "neutral"}
              aria-invalid={status?.tone === "error" || undefined}
              aria-describedby={status?.tone === "error" ? "google-review-qr-input-help google-review-qr-status" : "google-review-qr-input-help"}
            />
          </Field>
          <p id="google-review-qr-input-help" className="sr-only">The QR encodes a validated review URL or a write-review URL created from your full Place ID.</p>

          <Field label="PNG size" hint="Larger sizes suit print but create larger files.">
            <select id="google-review-qr-size" className="field" value={size} onChange={(event) => { setSize(Number(event.currentTarget.value)); clearOutput(); }} disabled={status?.tone === "neutral"}>
              <option value={512}>512 × 512px</option>
              <option value={1024}>1024 × 1024px</option>
              <option value={2048}>2048 × 2048px</option>
            </select>
          </Field>
        </div>

        <button type="submit" disabled={status?.tone === "neutral"} className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>
          {status?.tone === "neutral" ? "Creating QR…" : "Generate PNG QR"}
        </button>

        {status && (
          <div id="google-review-qr-status">
            <StatusMessage tone={status.tone}>{status.message}</StatusMessage>
          </div>
        )}
      </form>

      {result && (
        <section ref={resultRef} tabIndex={-1} aria-label="Generated Google review QR code" className="mt-8 scroll-mt-6 rounded-[22px]">
          <ResultPanel
            title="Review QR ready to test"
            actions={<a href={result.dataUrl} download={`google-review-qr-${result.size}px.png`} className="gradient-cta inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-[#062f2b] sm:w-auto">Download PNG</a>}
          >
            <div className="mx-auto w-full max-w-md rounded-2xl border border-line bg-white p-4">
              <Image src={result.dataUrl} alt="QR code linking to the checked Google review destination" width={result.size} height={result.size} sizes="(max-width: 640px) 320px, 420px" unoptimized className="h-auto w-full" />
            </div>
            <div className="mt-5 rounded-2xl bg-white p-4">
              <p className="field-label">Encoded destination</p>
              <code className="block break-all text-xs leading-5 text-teal-900">{result.destinationUrl}</code>
            </div>
            <div className="mt-5"><CopyButton text={result.destinationUrl} label="Copy review URL" /></div>
          </ResultPanel>
        </section>
      )}

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">Static QR limitations and checks</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-body">
          <li>The QR contains the destination directly. It has no scan analytics or editable redirect; a changed destination needs a new QR.</li>
          <li>Keep a clear white border, test at the intended print size, and scan the printed code on iOS and Android before publishing.</li>
          <li>Confirm the correct public business and review prompt. A Google account may be required to leave a review.</li>
          <li>Use a neutral request such as “Share your experience.” Never offer an incentive or ask only satisfied customers.</li>
        </ul>
      </div>
    </div>
  );
}
