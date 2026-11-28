"use client";

import { useState, type FormEvent } from "react";
import { CopyButton, Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";

type UtmParams = {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
};

type ToolStatus = { tone: "success" | "error"; message: string } | null;

const primaryButtonClass =
  "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function buildUtmUrl(baseUrl: string, params: UtmParams): string {
  const url = new URL(baseUrl);
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
  utmKeys.forEach((key) => url.searchParams.delete(key));

  const map: Record<string, keyof UtmParams> = {
    utm_source: "source",
    utm_medium: "medium",
    utm_campaign: "campaign",
    utm_term: "term",
    utm_content: "content",
  };
  for (const [key, field] of Object.entries(map)) {
    const val = params[field].trim();
    if (val) url.searchParams.set(key, val);
  }
  return url.toString();
}

export function GbpUtmLinkBuilder() {
  const [baseUrl, setBaseUrl] = useState("");
  const [params, setParams] = useState<UtmParams>({ source: "google", medium: "organic", campaign: "gbp", term: "", content: "" });
  const [result, setResult] = useState<string | null>(null);
  const [status, setStatus] = useState<ToolStatus>(null);

  function updateParam(key: keyof UtmParams, value: string) {
    setParams((prev) => ({ ...prev, [key]: value }));
    setResult(null);
    setStatus(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);

    if (!baseUrl.trim()) {
      setStatus({ tone: "error", message: "Enter a website URL first." });
      return;
    }

    try {
      const tagged = buildUtmUrl(baseUrl.trim(), params);
      setResult(tagged);
      setStatus({ tone: "success", message: "UTM parameters applied. Existing non-UTM parameters and the URL fragment are preserved." });
    } catch {
      setStatus({ tone: "error", message: "The URL could not be parsed. Check that it starts with https:// and is a valid web address." });
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Tag your GBP website link</h3>
        <p className="mt-2 text-sm leading-6 text-body">
          Paste your business website URL, fill in the UTM values and generate a tagged link. Only supported UTM fields are replaced;
          other query parameters and the URL fragment are kept as-is.
        </p>

        <div className="mt-7 space-y-5">
          <Field
            label="Website URL (required)"
            hint="Must start with https://. This is the URL you use in your Google Business Profile website field."
          >
            <input
              className="field"
              type="url"
              inputMode="url"
              value={baseUrl}
              onChange={(e) => { setBaseUrl(e.currentTarget.value); setResult(null); setStatus(null); }}
              placeholder="https://example.com"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              maxLength={2048}
              required
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Campaign source" hint="e.g. google">
              <input className="field" type="text" value={params.source} onChange={(e) => updateParam("source", e.currentTarget.value)} placeholder="google" maxLength={200} />
            </Field>
            <Field label="Campaign medium" hint="e.g. organic">
              <input className="field" type="text" value={params.medium} onChange={(e) => updateParam("medium", e.currentTarget.value)} placeholder="organic" maxLength={200} />
            </Field>
            <Field label="Campaign name" hint="e.g. gbp">
              <input className="field" type="text" value={params.campaign} onChange={(e) => updateParam("campaign", e.currentTarget.value)} placeholder="gbp" maxLength={200} />
            </Field>
            <Field label="Campaign term (optional)">
              <input className="field" type="text" value={params.term} onChange={(e) => updateParam("term", e.currentTarget.value)} placeholder="optional" maxLength={200} />
            </Field>
            <Field label="Campaign content (optional)" className="sm:col-span-2">
              <input className="field" type="text" value={params.content} onChange={(e) => updateParam("content", e.currentTarget.value)} placeholder="optional" maxLength={200} />
            </Field>
          </div>
        </div>

        <button type="submit" className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>
          Build tagged URL
        </button>

        {status && <StatusMessage tone={status.tone}>{status.message}</StatusMessage>}
      </form>

      {result && (
        <ResultPanel title="Tagged URL" actions={<CopyButton text={result} label="Copy URL" />}>
          <Field label="Your UTM-tagged link">
            <textarea className="field min-h-28 resize-y font-mono text-sm" value={result} readOnly rows={4} spellCheck={false} />
          </Field>
          <p className="mt-3 text-sm leading-6 text-body">
            Paste this URL into the <strong className="font-semibold text-ink">Website</strong> field of your Google Business Profile.
            Verify that it loads correctly before publishing.
          </p>
        </ResultPanel>
      )}

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">Before publishing</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-body">
          <li>Open the tagged URL and confirm the page loads as expected.</li>
          <li>Keep campaign values lowercase and consistent — mixing cases creates duplicate entries in GA4.</li>
          <li>UTM tags label website visits; they do not track calls, directions or WhatsApp outcomes.</li>
          <li>Do not place personal or sensitive data in campaign field values.</li>
        </ul>
      </div>
    </div>
  );
}
