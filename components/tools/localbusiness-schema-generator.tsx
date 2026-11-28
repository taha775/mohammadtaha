"use client";

import { useRef, useState, type FormEvent } from "react";
import { CopyButton, Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";

const subtypeGroups = [
  {
    label: "General business",
    options: ["LocalBusiness", "ProfessionalService", "HomeAndConstructionBusiness", "AutomotiveBusiness"],
  },
  {
    label: "Shops and food",
    options: ["Store", "GroceryStore", "ClothingStore", "ElectronicsStore", "Restaurant", "CafeOrCoffeeShop", "Bakery", "BarOrPub"],
  },
  {
    label: "Stay and activities",
    options: ["LodgingBusiness", "Hotel", "BedAndBreakfast", "SportsActivityLocation", "ExerciseGym", "EntertainmentBusiness"],
  },
  {
    label: "Health and personal care",
    options: ["HealthAndBeautyBusiness", "BeautySalon", "HairSalon", "DaySpa", "MedicalBusiness", "Dentist", "Pharmacy", "Physician"],
  },
  {
    label: "Property and finance",
    options: ["RealEstateAgent", "AccountingService", "Attorney", "FinancialService", "Electrician", "Plumber"],
  },
] as const;

const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
const hoursPattern = /^(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?\s+([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$/;

type BusinessForm = {
  name: string;
  website: string;
  subtype: string;
  phone: string;
  image: string;
  hours: string;
  profiles: string;
  includeAddress: boolean;
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  serviceArea: string;
  latitude: string;
  longitude: string;
};

const initialForm: BusinessForm = {
  name: "",
  website: "",
  subtype: "LocalBusiness",
  phone: "",
  image: "",
  hours: "",
  profiles: "",
  includeAddress: false,
  streetAddress: "",
  locality: "",
  region: "",
  postalCode: "",
  serviceArea: "",
  latitude: "",
  longitude: "",
};

type GenerationStatus = { tone: "success" | "error"; message: string } | null;

const primaryButtonClass = "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function normaliseHttpUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function normalisePhone(value: string) {
  const trimmed = value.trim();
  if (!/^\+?[0-9\s().-]+$/.test(trimmed)) return null;
  const digitCount = trimmed.replace(/\D/g, "").length;
  return digitCount >= 7 && digitCount <= 15 ? trimmed : null;
}

function normaliseHours(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const segments = trimmed.split(",").map((segment) => segment.trim());
  const normalised: string[] = [];

  for (const segment of segments) {
    const match = hoursPattern.exec(segment);
    if (!match) return null;

    const startDay = weekDays.findIndex((day) => day === match[1]);
    const endDay = match[2] ? weekDays.findIndex((day) => day === match[2]) : startDay;
    const opens = `${match[3]}:${match[4]}`;
    const closes = `${match[5]}:${match[6]}`;
    if (startDay < 0 || endDay < startDay || opens >= closes) return null;
    normalised.push(segment);
  }

  return normalised.join(", ");
}

function parseCoordinate(value: string, minimum: number, maximum: number) {
  const trimmed = value.trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed >= minimum && parsed <= maximum ? parsed : null;
}

function buildSchema(form: BusinessForm, website: string) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": form.subtype,
    name: form.name.trim(),
    url: website,
  };
  const omitted: string[] = [];

  if (form.phone.trim()) {
    const phone = normalisePhone(form.phone);
    if (phone) data.telephone = phone;
    else omitted.push("phone (use 7–15 digits with optional +, spaces, brackets, dots or hyphens)");
  }

  if (form.image.trim()) {
    const image = normaliseHttpUrl(form.image);
    if (image) data.image = image;
    else omitted.push("image URL (an absolute http:// or https:// URL is required)");
  }

  if (form.hours.trim()) {
    const hours = normaliseHours(form.hours);
    if (hours) data.openingHours = hours;
    else omitted.push("hours (use a format such as Mo-Fr 09:00-17:00; overnight ranges are not supported)");
  }

  const profileUrls = form.profiles.split(/\r?\n/).map((url) => url.trim()).filter(Boolean);
  const sameAs: string[] = [];
  const seenProfiles = new Set<string>();
  let invalidProfiles = 0;

  for (const profile of profileUrls) {
    const url = normaliseHttpUrl(profile);
    if (!url) {
      invalidProfiles += 1;
    } else if (!seenProfiles.has(url)) {
      seenProfiles.add(url);
      sameAs.push(url);
    }
  }

  if (sameAs.length) data.sameAs = sameAs;
  if (invalidProfiles) omitted.push(`${invalidProfiles} invalid profile URL${invalidProfiles === 1 ? "" : "s"}`);

  if (form.includeAddress) {
    const address: Record<string, string> = { "@type": "PostalAddress" };
    if (form.streetAddress.trim()) address.streetAddress = form.streetAddress.trim();
    if (form.locality.trim()) address.addressLocality = form.locality.trim();
    if (form.region.trim()) address.addressRegion = form.region.trim();
    if (form.postalCode.trim()) address.postalCode = form.postalCode.trim();

    if (Object.keys(address).length > 1) {
      address.addressCountry = "PK";
      data.address = address;
    }
  }

  if (form.serviceArea.trim()) data.areaServed = form.serviceArea.trim();

  const hasLatitude = Boolean(form.latitude.trim());
  const hasLongitude = Boolean(form.longitude.trim());
  if (hasLatitude || hasLongitude) {
    const latitude = parseCoordinate(form.latitude, -90, 90);
    const longitude = parseCoordinate(form.longitude, -180, 180);
    if (latitude !== null && longitude !== null) {
      data.geo = { "@type": "GeoCoordinates", latitude, longitude };
    } else {
      omitted.push("coordinates (both signed decimal values are required; latitude -90 to 90 and longitude -180 to 180)");
    }
  }

  return { data, omitted };
}

export function LocalBusinessSchemaGenerator() {
  const [form, setForm] = useState<BusinessForm>(initialForm);
  const [schema, setSchema] = useState("");
  const [generatedSignature, setGeneratedSignature] = useState("");
  const [generationStatus, setGenerationStatus] = useState<GenerationStatus>(null);
  const resultRef = useRef<HTMLElement>(null);

  function updateField<Key extends keyof BusinessForm>(key: Key, value: BusinessForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = form.name.trim();
    const website = normaliseHttpUrl(form.website);

    if (!name || !website) {
      setSchema("");
      setGeneratedSignature("");
      setGenerationStatus({
        tone: "error",
        message: !name
          ? "Enter the public business name."
          : "Enter a valid absolute http:// or https:// website URL without embedded credentials.",
      });
      return;
    }

    const { data, omitted } = buildSchema(form, website);
    setSchema(JSON.stringify(data, null, 2));
    setGeneratedSignature(JSON.stringify(form));
    setGenerationStatus({
      tone: "success",
      message: omitted.length
        ? `Generated LocalBusiness JSON-LD. Omitted optional values: ${omitted.join("; ")}.`
        : "Generated LocalBusiness JSON-LD. Empty optional fields were omitted; no ratings were added.",
    });
    window.requestAnimationFrame(() => resultRef.current?.focus());
  }

  const isStale = Boolean(schema) && generatedSignature !== JSON.stringify(form);

  return (
    <div>
      <form onSubmit={handleSubmit} className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Public business details</h3>
        <p className="mt-2 text-sm leading-6 text-body">Use accurate public information only. Format checks do not verify ownership, whether a page is publicly reachable, or search-engine eligibility.</p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="Business name (required)">
            <input id="schema-business-name" className="field" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="[FILL IN: public business name]" autoComplete="organization" required />
          </Field>

          <Field label="Public website URL (required)" hint="Use an absolute http:// or https:// URL. The tool checks format only.">
            <input id="schema-website" className="field" type="url" inputMode="url" value={form.website} onChange={(event) => updateField("website", event.target.value)} placeholder="[FILL IN: https://public-website.example]" autoComplete="url" required />
          </Field>

          <Field label="LocalBusiness subtype" hint="Choose the closest supported Schema.org type. Some types have additional recommended properties that this base generator does not collect.">
            <select id="schema-subtype" className="field" value={form.subtype} onChange={(event) => updateField("subtype", event.target.value)}>
              {subtypeGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((subtype) => <option key={subtype} value={subtype}>{subtype}</option>)}
                </optgroup>
              ))}
            </select>
          </Field>

          <Field label="Phone (optional)" hint="International format with 7–15 digits. Text and extensions are omitted.">
            <input id="schema-phone" className="field" type="tel" inputMode="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="[FILL IN: public phone number]" autoComplete="tel" />
          </Field>

          <Field label="Public image URL (optional)" hint="A direct, publicly accessible business image URL. Availability is not checked.">
            <input id="schema-image" className="field" type="url" inputMode="url" value={form.image} onChange={(event) => updateField("image", event.target.value)} placeholder="[FILL IN: public image URL]" />
          </Field>

          <Field label="Opening hours (optional)" hint="Comma-separated 24-hour ranges, such as Mo-Fr 09:00-17:00, Sa 10:00-14:00. Overnight ranges are not supported.">
            <input id="schema-hours" className="field" value={form.hours} onChange={(event) => updateField("hours", event.target.value)} placeholder="[FILL IN: Mo-Fr 09:00-17:00]" spellCheck={false} />
          </Field>

          <Field label="Public profile links (optional)" className="sm:col-span-2" hint="One absolute http:// or https:// URL per line. Valid links become sameAs; invalid links are omitted.">
            <textarea id="schema-profiles" className="field min-h-24 resize-y font-mono text-sm" value={form.profiles} onChange={(event) => updateField("profiles", event.target.value)} placeholder={"[FILL IN: one public profile URL per line]"} rows={3} spellCheck={false} />
          </Field>
        </div>

        <fieldset className="mt-8 border-t border-line pt-7">
          <legend className="px-1 text-base font-semibold text-ink">Optional public location</legend>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-white p-4">
            <input id="schema-include-address" type="checkbox" className="mt-1 size-4 shrink-0 accent-teal-700" checked={form.includeAddress} onChange={(event) => updateField("includeAddress", event.target.checked)} />
            <span>
              <span className="block text-sm font-semibold text-ink">Include a public address</span>
              <span className="mt-1 block text-xs leading-5 text-body">Leave this off for a private home address. Only publish an address that is genuinely public and appropriate.</span>
            </span>
          </label>

          {form.includeAddress && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Street address (optional)" className="sm:col-span-2">
                <input id="schema-street" className="field" value={form.streetAddress} onChange={(event) => updateField("streetAddress", event.target.value)} placeholder="[FILL IN: public street address]" autoComplete="street-address" />
              </Field>
              <Field label="City / locality (optional)">
                <input id="schema-locality" className="field" value={form.locality} onChange={(event) => updateField("locality", event.target.value)} placeholder="[FILL IN: city]" autoComplete="address-level2" />
              </Field>
              <Field label="Region / province (optional)">
                <input id="schema-region" className="field" value={form.region} onChange={(event) => updateField("region", event.target.value)} placeholder="[FILL IN: region]" autoComplete="address-level1" />
              </Field>
              <Field label="Postal code (optional)">
                <input id="schema-postal-code" className="field" value={form.postalCode} onChange={(event) => updateField("postalCode", event.target.value)} placeholder="[FILL IN: postal code]" autoComplete="postal-code" />
              </Field>
              <Field label="Country code" hint="Fixed to PK for this generator and included only with a public address.">
                <input id="schema-country" className="field bg-card" value="PK" readOnly aria-readonly="true" />
              </Field>
            </div>
          )}
        </fieldset>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="Service area (optional)" className="sm:col-span-2" hint="Name the cities or regions genuinely served. This becomes areaServed text and does not create fictional branches.">
            <input id="schema-service-area" className="field" value={form.serviceArea} onChange={(event) => updateField("serviceArea", event.target.value)} placeholder="[FILL IN: public service area]" />
          </Field>
          <Field label="Latitude (optional)" hint="Signed decimal from -90 to 90. Both coordinates are required to generate geo.">
            <input id="schema-latitude" className="field" inputMode="decimal" value={form.latitude} onChange={(event) => updateField("latitude", event.target.value)} placeholder="[FILL IN: latitude]" spellCheck={false} />
          </Field>
          <Field label="Longitude (optional)" hint="Signed decimal from -180 to 180. Publish coordinates only when appropriate.">
            <input id="schema-longitude" className="field" inputMode="decimal" value={form.longitude} onChange={(event) => updateField("longitude", event.target.value)} placeholder="[FILL IN: longitude]" spellCheck={false} />
          </Field>
        </div>

        <button type="submit" className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>Generate JSON-LD</button>

        {isStale ? (
          <StatusMessage>Form inputs changed. Generate again to update the JSON-LD; your previous output and manual edits have been kept.</StatusMessage>
        ) : generationStatus ? (
          <StatusMessage tone={generationStatus.tone}>{generationStatus.message}</StatusMessage>
        ) : null}
      </form>

      {schema && (
        <section ref={resultRef} tabIndex={-1} aria-label="Generated LocalBusiness JSON-LD" className="mt-8 scroll-mt-6 rounded-[22px]">
          <ResultPanel title="Editable LocalBusiness JSON-LD" actions={<CopyButton text={schema} label="Copy JSON-LD" disabled={isStale} />}>
            <Field label="Generated script">
              <textarea
                id="schema-output"
                className="field min-h-96 resize-y font-mono text-sm"
                value={schema}
                onChange={(event) => setSchema(event.target.value)}
                rows={18}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                aria-describedby="schema-edit-hint"
              />
            </Field>
            <p id="schema-edit-hint" className="mt-2 text-xs leading-5 text-body">You can edit this script directly. Manual edits are not re-validated; check the final JSON before publishing.</p>

            <div className="mt-6 rounded-2xl bg-white p-4 text-sm leading-6 text-body">
              <p className="font-semibold text-ink">Validate before publishing</p>
              <p className="mt-1">Paste the script into the staged or live page, then test the page URL. The structured data must match visible business information. Valid JSON is not rich-result eligibility, and no ratings are generated.</p>
              <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <li><a href="https://validator.schema.org/" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900">Schema.org validator<span className="sr-only"> (opens in a new tab)</span></a></li>
                <li><a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900">Google Rich Results Test<span className="sr-only"> (opens in a new tab)</span></a></li>
              </ul>
            </div>
          </ResultPanel>
        </section>
      )}
    </div>
  );
}
