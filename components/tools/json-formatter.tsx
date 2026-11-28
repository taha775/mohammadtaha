"use client";

import { useState } from "react";
import { CopyButton, Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";

type ActionResult = "format" | "minify" | "validate";
type ToolStatus = { tone: "success" | "error"; message: string; location?: string } | null;

const primaryButtonClass = "inline-flex min-h-11 items-center justify-center rounded-full bg-teal-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";
const secondaryButtonClass = "inline-flex min-h-11 items-center justify-center rounded-full border border-teal-900/20 bg-white px-5 py-2.5 text-sm font-semibold text-teal-900 transition hover:border-teal-700 hover:bg-mint-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function locationAt(source: string, position: number, basis: string) {
  const line = source.slice(0, position).split("\n").length;
  const previousNewline = position === 0 ? -1 : source.lastIndexOf("\n", position - 1);
  const column = position - previousNewline;
  return `Line ${line}, column ${column}, ${basis}.`;
}

function unexpectedTokenPosition(source: string, message: string) {
  const tokenMatch = /Unexpected token\s+['"]([^'"]+)['"]/i.exec(message);
  const token = tokenMatch?.[1];
  if (!token) return null;

  let inString = false;
  let escaped = false;
  for (let index = 0; index <= source.length - token.length; index += 1) {
    const character = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') {
      inString = true;
      continue;
    }
    if (source.startsWith(token, index)) return index;
  }
  return null;
}

function describeParseError(source: string, error: unknown) {
  const message = error instanceof Error ? error.message : "The browser could not parse this text.";
  const positionMatch = /(?:at position|position)\s+(\d+)/i.exec(message);
  const position = positionMatch ? Number(positionMatch[1]) : Number.NaN;

  if (Number.isInteger(position) && position >= 0 && position <= source.length) {
    return { message, location: locationAt(source, position, "calculated from the reported position") };
  }

  const lineColumnMatch = /line\s+(\d+)\s+column\s+(\d+)/i.exec(message);
  if (lineColumnMatch) {
    return { message, location: `Line ${lineColumnMatch[1]}, column ${lineColumnMatch[2]}, as reported by your browser.` };
  }

  const estimatedPosition = unexpectedTokenPosition(source, message);
  if (estimatedPosition !== null) {
    return { message, location: locationAt(source, estimatedPosition, "estimated from the unexpected token") };
  }

  return { message, location: locationAt(source, source.length, "shown at the end of input because this browser did not report an exact position") };
}

function topLevelType(value: unknown) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "an array";
  return `a ${typeof value}`;
}

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<ToolStatus>(null);

  function runAction(action: ActionResult) {
    if (!input.trim()) {
      setOutput("");
      setStatus({ tone: "error", message: "Paste JSON before running this action.", location: "No input was provided." });
      return;
    }

    try {
      const parsed: unknown = JSON.parse(input);

      if (action === "validate") {
        setStatus({ tone: "success", message: `Valid JSON. The top-level value is ${topLevelType(parsed)}. Syntax only; API rules are not checked.` });
        return;
      }

      const nextOutput = action === "format" ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed);
      setOutput(nextOutput ?? "");
      setStatus({
        tone: "success",
        message: action === "format" ? "Formatted valid JSON with two-space indentation." : "Minified valid JSON without changing its parsed value.",
      });
    } catch (error) {
      const details = describeParseError(input, error);
      setOutput("");
      setStatus({ tone: "error", message: details.message, location: details.location });
    }
  }

  function updateInput(value: string) {
    setInput(value);
    setOutput("");
    setStatus(null);
  }

  return (
    <div>
      <div className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Paste and check JSON</h3>
        <p className="mt-2 text-sm leading-6 text-body">Everything runs in this tab with JavaScript&apos;s JSON.parse. No file upload, server request or storage is used.</p>

        <div className="mt-7">
          <Field label="JSON input (required)">
            <textarea
              id="json-input"
              className="field min-h-72 resize-y font-mono text-sm"
              value={input}
              onChange={(event) => updateInput(event.target.value)}
              placeholder={'[FILL IN: paste valid JSON]'}
              rows={12}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-describedby={status?.tone === "error" ? "json-input-hint json-error" : "json-input-hint"}
              aria-invalid={status?.tone === "error" || undefined}
            />
          </Field>
          <p id="json-input-hint" className="mt-2 text-xs leading-5 text-body">Strict JSON only: comments, trailing commas and unquoted keys are not accepted.</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={primaryButtonClass} onClick={() => runAction("format")}>Format</button>
          <button type="button" className={secondaryButtonClass} onClick={() => runAction("minify")}>Minify</button>
          <button type="button" className={secondaryButtonClass} onClick={() => runAction("validate")}>Validate</button>
        </div>

        {status && (
          <div id={status.tone === "error" ? "json-error" : undefined}>
            <StatusMessage tone={status.tone}>
              {status.tone === "error" ? <><strong>Invalid JSON.</strong> {status.location} {status.message}</> : status.message}
            </StatusMessage>
          </div>
        )}
      </div>

      <ResultPanel title="Output with line numbers" actions={<CopyButton text={output} label="Copy JSON" disabled={!output} />}>
        {output ? (
          <div className="max-h-96 overflow-auto rounded-2xl border border-teal-950 bg-teal-950">
            <ol aria-label="JSON output, one line per item" className="min-w-full font-mono text-xs leading-6">
              {output.split("\n").map((line, index) => (
                <li key={`${index + 1}-${line}`} className="grid grid-cols-[3rem_minmax(0,1fr)]">
                  <span aria-hidden="true" className="sticky left-0 border-r border-white/10 bg-teal-950 px-3 py-1 text-right text-sage-300 select-none">{index + 1}</span>
                  <code className="block whitespace-pre-wrap break-words px-4 py-1 text-mint-100">{line || "\u00a0"}</code>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="tool-output text-sm leading-6 text-body">Valid JSON output will appear here after formatting or minifying. Copy becomes available when there is output.</div>
        )}
      </ResultPanel>
    </div>
  );
}
