"use client";

import { useState, type FormEvent } from "react";
import { Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";

type CheckResult = {
  titleLength: number;
  titleOver: boolean;
  shortDescLength: number;
  shortDescOver: boolean;
  titleHasKeyword: boolean;
  shortDescHasKeyword: boolean;
  duplicateKeywords: string[];
};

type ToolStatus = { tone: "success" | "error" | "neutral"; message: string } | null;

const primaryButtonClass =
  "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

const TITLE_LIMIT = 30;
const SHORT_DESC_LIMIT = 80;

function tokenise(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[\s,.\-/|&]+/)
    .map((w) => w.replace(/[^a-z0-9]/g, ""))
    .filter(Boolean);
}

function findDuplicates(a: string[], b: string[]): string[] {
  return a.filter((word) => word.length > 3 && b.includes(word));
}

function runCheck(title: string, shortDesc: string, keyword: string): CheckResult {
  const titleLower = title.toLowerCase();
  const shortDescLower = shortDesc.toLowerCase();
  const keywordLower = keyword.toLowerCase().trim();

  const titleTokens = tokenise(title);
  const shortDescTokens = tokenise(shortDesc);
  const duplicateKeywords = findDuplicates(titleTokens, shortDescTokens);

  return {
    titleLength: title.length,
    titleOver: title.length > TITLE_LIMIT,
    shortDescLength: shortDesc.length,
    shortDescOver: shortDesc.length > SHORT_DESC_LIMIT,
    titleHasKeyword: keywordLower ? titleLower.includes(keywordLower) : false,
    shortDescHasKeyword: keywordLower ? shortDescLower.includes(keywordLower) : false,
    duplicateKeywords,
  };
}

function LengthBar({ length, limit }: { length: number; limit: number }) {
  const pct = Math.min(100, Math.round((length / limit) * 100));
  const over = length > limit;
  return (
    <div className="mt-2">
      <div className="h-2 w-full overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full transition-all ${over ? "bg-red-500" : pct > 85 ? "bg-amber-400" : "bg-teal-600"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className={`mt-1 text-xs font-semibold ${over ? "text-red-700" : "text-body"}`}>
        {length}/{limit} characters{over ? ` — ${length - limit} over limit` : ""}
      </p>
    </div>
  );
}

function CheckRow({ pass, label }: { pass: boolean; label: string }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-6 text-body">
      <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${pass ? "bg-mint-100 text-teal-700" : "bg-red-100 text-red-700"}`}>
        {pass ? "✓" : "✗"}
      </span>
      {label}
    </li>
  );
}

export function AppStoreKeywordChecker() {
  const [title, setTitle] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [keyword, setKeyword] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [status, setStatus] = useState<ToolStatus>(null);

  function reset() {
    setResult(null);
    setStatus(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() && !shortDesc.trim()) {
      setStatus({ tone: "error", message: "Enter at least a title or a short description to check." });
      return;
    }
    setResult(runCheck(title, shortDesc, keyword));
    setStatus({ tone: "neutral", message: "Results below are a local string check only — no live store data or ranking signals are used." });
  }

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Check your app listing text</h3>
        <p className="mt-2 text-sm leading-6 text-body">
          Paste your app title and short description, add a target keyword, and get a quick readout of length, keyword placement and
          obvious duplication. No live store data is used.
        </p>

        <div className="mt-7 space-y-5">
          <Field label="App title" hint={`Target: ${TITLE_LIMIT} characters. Applies to both Play Store short title and App Store title field.`}>
            <input
              className="field"
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.currentTarget.value); reset(); }}
              placeholder="Your App Name"
              maxLength={120}
            />
            {title && <LengthBar length={title.length} limit={TITLE_LIMIT} />}
          </Field>

          <Field label="Short description" hint={`Target: ${SHORT_DESC_LIMIT} characters. Applies to Play Store short description.`}>
            <textarea
              className="field min-h-24 resize-y"
              value={shortDesc}
              onChange={(e) => { setShortDesc(e.currentTarget.value); reset(); }}
              placeholder="One sentence describing your app"
              maxLength={500}
              rows={3}
            />
            {shortDesc && <LengthBar length={shortDesc.length} limit={SHORT_DESC_LIMIT} />}
          </Field>

          <Field label="Target keyword (optional)" hint="The main keyword you want to check for placement. Leave blank to skip keyword checks.">
            <input
              className="field"
              type="text"
              value={keyword}
              onChange={(e) => { setKeyword(e.currentTarget.value); reset(); }}
              placeholder="e.g. task manager"
              maxLength={100}
            />
          </Field>
        </div>

        <button type="submit" className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>
          Run check
        </button>

        {status && <StatusMessage tone={status.tone === "neutral" ? "success" : status.tone}>{status.message}</StatusMessage>}
      </form>

      {result && (
        <ResultPanel title="Check results">
          <ul className="space-y-3">
            <CheckRow pass={!result.titleOver} label={`Title length: ${result.titleLength}/${TITLE_LIMIT} characters${result.titleOver ? " — shorten to fit store limits" : " — within target"}`} />
            <CheckRow pass={!result.shortDescOver} label={`Short description: ${result.shortDescLength}/${SHORT_DESC_LIMIT} characters${result.shortDescOver ? " — over target length" : " — within target"}`} />
            {keyword && (
              <>
                <CheckRow pass={result.titleHasKeyword} label={`Target keyword "${keyword}" ${result.titleHasKeyword ? "found" : "not found"} in title`} />
                <CheckRow pass={result.shortDescHasKeyword} label={`Target keyword "${keyword}" ${result.shortDescHasKeyword ? "found" : "not found"} in short description`} />
              </>
            )}
            <CheckRow
              pass={result.duplicateKeywords.length === 0}
              label={
                result.duplicateKeywords.length === 0
                  ? "No repeated keywords found between title and short description"
                  : `Repeated words: ${result.duplicateKeywords.slice(0, 6).join(", ")} — review for wasted space`
              }
            />
          </ul>
        </ResultPanel>
      )}

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">What this check does not do</h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-body">
          <li>It does not fetch live store data, search volume or competitive rankings.</li>
          <li>Store character limits and policies can change — always verify in the current console.</li>
          <li>Keyword repetition is flagged as a prompt to review, not a penalty score.</li>
          <li>Natural language and store-specific indexing rules matter beyond simple text matching.</li>
        </ul>
      </div>
    </div>
  );
}
