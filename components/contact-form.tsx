"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { emailHref, site } from "@/lib/site";

type FormValues = {
  name: string;
  email: string;
  businessWebsite: string;
  service: string;
  message: string;
  consent: boolean;
};

type FormField = keyof FormValues;
type FormErrors = Partial<Record<FormField, string>>;
type Feedback = {
  kind: "error" | "info" | "success";
  title: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  businessWebsite: "",
  service: "",
  message: "",
  consent: false,
};

const fieldOrder: readonly FormField[] = [
  "name",
  "email",
  "businessWebsite",
  "service",
  "message",
  "consent",
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Enter your name.";
  } else if (name.length < 2) {
    errors.name = "Enter at least 2 characters for your name.";
  } else if (name.length > 100) {
    errors.name = "Keep your name to 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }

  if (values.businessWebsite.trim().length > 200) {
    errors.businessWebsite = "Keep the business or website detail to 200 characters or fewer.";
  }

  if (!values.service) {
    errors.service = "Choose a service or select “Not sure yet”.";
  }

  if (!message) {
    errors.message = "Describe what you want to discuss.";
  } else if (message.length < 20) {
    errors.message = "Add a little more detail, at least 20 characters.";
  } else if (message.length > 3000) {
    errors.message = "Keep your message to 3,000 characters or fewer.";
  }

  if (!values.consent) {
    errors.consent = "Confirm that these details may be used to respond to your enquiry.";
  }

  return errors;
}

function formatDraft(values: FormValues) {
  return [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Business or website: ${values.businessWebsite.trim() || "Not provided"}`,
    `Service: ${values.service}`,
    "",
    "Message:",
    values.message.trim(),
  ].join("\n");
}

function createMailto(values: FormValues) {
  const subject = `Project enquiry — ${values.service}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatDraft(values))}`;
}

function copyWithFallback(text: string) {
  const activeElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.inset = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  textarea.remove();
  activeElement?.focus();
  return copied;
}

export function ContactForm({ serviceOptions }: { serviceOptions: readonly string[] }) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [preparedDraft, setPreparedDraft] = useState<FormValues | null>(null);
  const [mailtoHref, setMailtoHref] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const endpoint = site.contactFormEndpoint.trim();
  const directEmail = emailHref();
  const submitLabel = endpoint
    ? "Send message"
    : directEmail
      ? "Prepare email draft"
      : "Validate and prepare draft";

  const modeNote = endpoint
    ? "Submitting sends these details to the configured contact endpoint. An accepted request is not confirmation that the message has been read."
    : directEmail
      ? "This opens your email app with a prepared draft. The website does not send or store it; you must review and send it from your email app."
      : "No contact endpoint or real email address is configured. This form will validate your message and let you copy it; nothing will be sent or stored.";

  function updateField<Field extends FormField>(field: Field, value: FormValues[Field]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFeedback(null);
    setPreparedDraft(null);
    setMailtoHref("");
    setCopyState("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFeedback(null);
    setPreparedDraft(null);
    setMailtoHref("");
    setCopyState("idle");

    const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      setFeedback({
        kind: "error",
        title: "The message has not been sent.",
        message: `Please review the form. ${nextErrors[firstInvalidField]}`,
      });
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    const payload: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      businessWebsite: values.businessWebsite.trim(),
      service: values.service,
      message: values.message.trim(),
      consent: values.consent,
    };

    setIsSubmitting(true);

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          setPreparedDraft(payload);
          setFeedback({
            kind: "error",
            title: "The contact service did not accept the message.",
            message: `The endpoint returned HTTP ${response.status}. Delivery has not been confirmed. Your draft is still available below, so you can retry or copy it.`,
          });
          return;
        }

        setFeedback({
          kind: "success",
          title: "The contact service accepted the submission.",
          message: "This confirms the endpoint response only, not that the message has been read or that a project is booked. No response time is promised here.",
        });
        return;
      }

      setPreparedDraft(payload);

      if (directEmail) {
        const href = createMailto(payload);
        setMailtoHref(href);
        setFeedback({
          kind: "info",
          title: "Your email draft is ready.",
          message: "Your email app has been asked to open. Nothing has been sent or stored by this website. Review the draft and send it from your email app; if it did not open, use the link below.",
        });
        window.location.href = href;
        return;
      }

      setFeedback({
        kind: "error",
        title: "Your message has not been sent.",
        message: "No delivery channel is configured. Copy the draft below and keep it until a real contact channel is available. Closing or refreshing this page will discard the form entries.",
      });
    } catch {
      setPreparedDraft(payload);
      setFeedback({
        kind: "error",
        title: "The message could not be sent.",
        message: "The contact service could not be reached, so delivery has not been confirmed. Your draft is still available below; try again or copy it.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyDraft() {
    if (!preparedDraft) return;
    const text = formatDraft(preparedDraft);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopyState("copied");
      } else {
        setCopyState(copyWithFallback(text) ? "copied" : "error");
      }
    } catch {
      setCopyState(copyWithFallback(text) ? "copied" : "error");
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      aria-describedby="contact-form-mode"
      aria-busy={isSubmitting}
      className="rounded-[26px] border border-line bg-white p-6 shadow-[0_18px_55px_-35px_rgba(11,46,44,0.35)] sm:p-8"
    >
      <h2 id="contact-form-title" className="text-2xl font-semibold tracking-[-0.03em] text-ink">Project enquiry</h2>
      <p id="contact-form-mode" className="mt-3 rounded-2xl bg-mint-50 p-4 text-sm leading-6 text-body">{modeNote}</p>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-body"><span aria-hidden="true">*</span> Required fields</p>

      <fieldset disabled={isSubmitting} className="mt-5 min-w-0 space-y-6">
        <legend className="sr-only">Project enquiry details</legend>

        <div>
          <label htmlFor="contact-name" className="field-label">Name <span aria-hidden="true">*</span></label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`field ${errors.name ? "border-teal-800 ring-1 ring-teal-800/20" : ""}`}
            placeholder="Your name"
          />
          {errors.name && <p id="contact-name-error" className="mt-2 text-sm font-semibold leading-6 text-teal-800">Error: {errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label">Email <span aria-hidden="true">*</span></label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            maxLength={254}
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`field ${errors.email ? "border-teal-800 ring-1 ring-teal-800/20" : ""}`}
            placeholder="you@example.com"
          />
          {errors.email && <p id="contact-email-error" className="mt-2 text-sm font-semibold leading-6 text-teal-800">Error: {errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-business-website" className="field-label">Business or website <span className="font-normal text-body">(optional)</span></label>
          <input
            id="contact-business-website"
            name="businessWebsite"
            type="text"
            autoComplete="organization"
            maxLength={200}
            value={values.businessWebsite}
            onChange={(event) => updateField("businessWebsite", event.target.value)}
            aria-invalid={errors.businessWebsite ? true : undefined}
            aria-describedby={errors.businessWebsite ? "contact-business-website-error" : "contact-business-website-hint"}
            className={`field ${errors.businessWebsite ? "border-teal-800 ring-1 ring-teal-800/20" : ""}`}
            placeholder="Business name or website URL"
          />
          <p id="contact-business-website-hint" className="mt-2 text-xs leading-5 text-body">A public product or website link can provide useful context.</p>
          {errors.businessWebsite && <p id="contact-business-website-error" className="mt-2 text-sm font-semibold leading-6 text-teal-800">Error: {errors.businessWebsite}</p>}
        </div>

        <div>
          <label htmlFor="contact-service" className="field-label">Service <span aria-hidden="true">*</span></label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={(event) => updateField("service", event.target.value)}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className={`field ${errors.service ? "border-teal-800 ring-1 ring-teal-800/20" : ""}`}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {errors.service && <p id="contact-service-error" className="mt-2 text-sm font-semibold leading-6 text-teal-800">Error: {errors.service}</p>}
        </div>

        <div>
          <label htmlFor="contact-message" className="field-label">Message <span aria-hidden="true">*</span></label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            minLength={20}
            maxLength={3000}
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`contact-message-hint contact-message-count${errors.message ? " contact-message-error" : ""}`}
            className={`field resize-y ${errors.message ? "border-teal-800 ring-1 ring-teal-800/20" : ""}`}
            placeholder="What are you building, what problem should it solve, and what have you tried so far?"
          />
          <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs leading-5 text-body">
            <p id="contact-message-hint">Do not include passwords, secret keys, private customer lists or payment details.</p>
            <p id="contact-message-count" className="font-mono">{values.message.length}/3000</p>
          </div>
          {errors.message && <p id="contact-message-error" className="mt-2 text-sm font-semibold leading-6 text-teal-800">Error: {errors.message}</p>}
        </div>

        <div>
          <div className={`flex items-start gap-3 rounded-2xl border p-4 ${errors.consent ? "border-teal-800 bg-mint-50" : "border-line bg-card"}`}>
            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={(event) => updateField("consent", event.target.checked)}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              className="mt-1 size-4 shrink-0 accent-teal-700"
            />
            <label htmlFor="contact-consent" className="text-sm leading-6 text-body">
              I agree that these details may be used to respond to this enquiry. Read the <Link href="/privacy-policy" className="font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">Privacy Policy</Link>. <span aria-hidden="true">*</span>
            </label>
          </div>
          {errors.consent && <p id="contact-consent-error" className="mt-2 text-sm font-semibold leading-6 text-teal-800">Error: {errors.consent}</p>}
        </div>
      </fieldset>

      {feedback && (
        <div
          role={feedback.kind === "error" ? "alert" : "status"}
          aria-live={feedback.kind === "error" ? "assertive" : "polite"}
          aria-atomic="true"
          className={`mt-6 rounded-2xl border-l-4 p-4 ${feedback.kind === "success" ? "border-teal-600 bg-mint-50" : feedback.kind === "info" ? "border-sage-300 bg-card" : "border-teal-800 bg-mint-50"}`}
        >
          <p className="font-semibold text-ink">{feedback.title}</p>
          <p className="mt-1 text-sm leading-6 text-body">{feedback.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="gradient-cta mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold text-teal-950 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Sending…" : submitLabel}
      </button>
      <p className="mt-4 text-xs leading-6 text-body">An enquiry is not a booking, payment or paid engagement. Scope and fees are agreed separately in writing.</p>

      {preparedDraft && (
        <div className="mt-7 rounded-2xl border border-line bg-card p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-base font-semibold text-ink">Prepared draft</h3>
            <button
              type="button"
              onClick={copyDraft}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-teal-700 px-5 py-2 text-sm font-semibold text-teal-800 transition hover:bg-mint-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
            >
              {copyState === "copied" ? "Draft copied" : "Copy draft to clipboard"}
            </button>
          </div>
          <p aria-live="polite" className="mt-3 text-sm leading-6 text-body">
            {copyState === "copied"
              ? "The draft was copied to your clipboard. Copying it did not send the message."
              : copyState === "error"
                ? "Clipboard access was blocked. Select the draft below and copy it manually."
                : "Copying or selecting this draft does not send the message."}
          </p>
          <pre tabIndex={0} aria-label="Prepared message draft" className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-white p-4 font-sans text-sm leading-6 text-body focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600">{formatDraft(preparedDraft)}</pre>
          {mailtoHref && <a href={mailtoHref} className="mt-4 inline-flex font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:text-teal-900">Open the email draft again</a>}
        </div>
      )}
    </form>
  );
}
