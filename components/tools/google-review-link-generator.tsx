"use client";

import { useRef, useState, type FormEvent } from "react";
import { CopyButton, Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";
import { parseReviewDestination, type ReviewDestination } from "@/lib/tools/google-review";

type ToolStatus = { tone: "success" | "error"; message: string } | null;

const primaryButtonClass = "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function sourceMessage(destination: ReviewDestination) {
  if (destination.source === "short-review-url") {
    return "Kept Google’s official short review path exactly; no Place ID was guessed or looked up.";
  }
  if (destination.source === "google-review-url") {
    return "Normalised the supplied Google review URL using its existing Place ID.";
  }
  return "Created the write-review URL from the full Place ID you supplied. No Place ID lookup was performed.";
}

export function GoogleReviewLinkGenerator() {
  const [input, setInput] = useState("");
  const [destination, setDestination] = useState<ReviewDestination | null>(null);
  const [status, setStatus] = useState<ToolStatus>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  function updateInput(value: string) {
    setInput(value);
    setDestination(null);
    setStatus(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDestination(null);

    try {
      const nextDestination = parseReviewDestination(input);
      setDestination(nextDestination);
      setStatus({ tone: "success", message: "Supported review-link format accepted. Open the result and confirm that it shows the intended public business before sharing it." });
      window.requestAnimationFrame(() => resultRef.current?.focus());
    } catch (error) {
      setStatus({ tone: "error", message: error instanceof Error ? error.message : "The review link could not be checked." });
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Use an official review destination</h3>
        <p className="mt-2 text-sm leading-6 text-body">In Google Business Profile, choose <strong className="font-semibold text-ink">Get more reviews</strong> and copy the official review link. A full Google Place ID also works; a business name or ordinary Maps share link does not.</p>

        <div className="mt-7">
          <Field label="Official Google review URL or full Place ID (required)" hint="Supported forms include https://search.google.com/local/writereview?placeid=ChI… and https://g.page/r/CODE/review. This is a format check, not a live Google lookup.">
            <input
              ref={inputRef}
              id="google-review-input"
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
              aria-invalid={status?.tone === "error" || undefined}
              aria-describedby={status?.tone === "error" ? "google-review-help google-review-error" : "google-review-help"}
            />
          </Field>
          <p id="google-review-help" className="mt-2 text-xs leading-5 text-body">Nothing is sent to Google or a server by this tool. Reachability, profile ownership, review eligibility and current Google behaviour are not checked.</p>
          {status?.tone === "error" && <p id="google-review-error" className="sr-only">{status.message}</p>}
        </div>

        <button type="submit" className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>Create review link</button>

        {status && (
          <div id="google-review-status">
            <StatusMessage tone={status.tone}>{status.message}</StatusMessage>
          </div>
        )}
      </form>

      {destination && (
        <section ref={resultRef} tabIndex={-1} aria-label="Generated Google review link" className="mt-8 scroll-mt-6 rounded-[22px]">
          <ResultPanel title="Review destination ready to check" actions={<CopyButton text={destination.url} label="Copy review URL" />}>
            <Field label="Write-review URL">
              <textarea id="google-review-output" className="field min-h-28 resize-y font-mono text-sm" value={destination.url} readOnly rows={3} spellCheck={false} />
            </Field>
            <p className="mt-3 text-sm leading-6 text-body">{sourceMessage(destination)}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={destination.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-teal-900 px-5 py-2.5 text-sm font-semibold text-teal-900 transition hover:bg-mint-50">
                Open destination<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="text-xs leading-5 text-body">Opening it contacts Google.</p>
            </div>
          </ResultPanel>
        </section>
      )}

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">Before publishing or printing</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-body">
          <li>Open the link signed out and signed in, then confirm the business name and review prompt.</li>
          <li>Ask neutrally for feedback: “Share your experience.” Do not reward reviews or filter requests by sentiment.</li>
          <li>A valid format does not verify ownership, prove a profile is eligible, or guarantee review submissions or search visibility.</li>
        </ul>
      </div>
    </div>
  );
}
