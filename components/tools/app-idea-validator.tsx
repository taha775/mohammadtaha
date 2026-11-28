"use client";

import { useRef, useState, type FormEvent } from "react";
import { Field, ResultPanel, StatusMessage } from "@/components/tools/primitives";

type RatingOption = { value: string; label: string; rating: number };

const problemOptions: readonly RatingOption[] = [
  { value: "1", label: "1 — Idea only; the problem is vague", rating: 1 },
  { value: "2", label: "2 — Problem named; frequency or impact is unclear", rating: 2 },
  { value: "3", label: "3 — Specific problem; supporting evidence is limited", rating: 3 },
  { value: "4", label: "4 — Clear, recurring problem with some user evidence", rating: 4 },
  { value: "5", label: "5 — Clear, painful problem supported by direct user evidence", rating: 5 },
];

const audienceOptions: readonly RatingOption[] = [
  { value: "1", label: "1 — “Everyone” or no defined audience", rating: 1 },
  { value: "2", label: "2 — Broad group; needs and context are unclear", rating: 2 },
  { value: "3", label: "3 — Specific group; access to users is unproven", rating: 3 },
  { value: "4", label: "4 — Defined group with a plausible way to reach them", rating: 4 },
  { value: "5", label: "5 — Defined group you can interview and reach directly", rating: 5 },
];

const competitionOptions: readonly RatingOption[] = [
  { value: "unassessed", label: "Not assessed — alternatives have not been reviewed (0/5)", rating: 0 },
  { value: "low", label: "Low after review — few direct alternatives found (4/5)", rating: 4 },
  { value: "medium", label: "Medium — several alternatives; gaps are unproven (2/5)", rating: 2 },
  { value: "high", label: "High — established direct alternatives (1/5)", rating: 1 },
];

const buildOptions: readonly RatingOption[] = [
  { value: "unassessed", label: "Not estimated — scope or resources are unclear (0/5)", rating: 0 },
  { value: "small", label: "Small — manageable prototype with current resources (5/5)", rating: 5 },
  { value: "moderate", label: "Moderate — known scope with some new work (4/5)", rating: 4 },
  { value: "large", label: "Large — integrations, content or new skills needed (2/5)", rating: 2 },
  { value: "very-large", label: "Very large — significant scope, team or funding needed (1/5)", rating: 1 },
];

const monetisationOptions: readonly RatingOption[] = [
  { value: "free", label: "Free — no direct revenue plan yet (1/5)", rating: 1 },
  { value: "ads", label: "Ads — depends on sustained usage; no revenue estimate (2/5)", rating: 2 },
  { value: "paid", label: "Paid — direct purchase path; demand remains untested (4/5)", rating: 4 },
  { value: "subscription", label: "Subscription — ongoing value needed; retention untested (4/5)", rating: 4 },
];

const rubric = [
  { id: "problem", label: "Problem clarity", weight: 30, basis: "Your evidence-based problem self-rating." },
  { id: "audience", label: "Audience", weight: 20, basis: "Your audience-specificity and access self-rating." },
  { id: "competition", label: "Competition", weight: 20, basis: "Your review of direct alternatives; unassessed scores zero." },
  { id: "monetisation", label: "Monetisation", weight: 15, basis: "The revenue-path assumption shown in the selected option." },
  { id: "build-effort", label: "Build effort", weight: 15, basis: "Your scope estimate relative to current skills, time and team." },
] as const;

type CategoryId = (typeof rubric)[number]["id"];

type IdeaForm = {
  idea: string;
  targetUser: string;
  problem: string;
  monetisation: string;
  platforms: string;
  problemClarity: string;
  audienceFocus: string;
  competition: string;
  buildEffort: string;
};

const initialForm: IdeaForm = {
  idea: "",
  targetUser: "",
  problem: "",
  monetisation: "",
  platforms: "",
  problemClarity: "",
  audienceFocus: "",
  competition: "",
  buildEffort: "",
};

const risks: Record<CategoryId, string> = {
  problem: "The problem may not be specific or painful enough to justify a build.",
  audience: "The intended user may be too broad or too hard to reach for useful interviews.",
  competition: "Unreviewed or strong alternatives could make differentiation difficult.",
  monetisation: "The selected revenue path may not match what users will actually pay for or sustain.",
  "build-effort": "The first version may exceed the time, skills or resources available.",
};

type CategoryResult = {
  id: CategoryId;
  label: string;
  points: number;
  maximum: number;
  note: string;
  risk: string;
};

type IdeaResult = {
  total: number;
  verdict: string;
  categories: CategoryResult[];
  weakest: CategoryResult;
  biggestRisk: string;
};

const primaryButtonClass = "gradient-cta inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-[#062f2b] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function ratingFor(options: readonly RatingOption[], value: string) {
  return options.find((option) => option.value === value);
}

function verdictFor(total: number) {
  if (total >= 80) return "Promising enough for a small validation test — not proof of demand.";
  if (total >= 60) return "Worth testing the weakest assumption before committing to a full build.";
  if (total >= 40) return "Several assumptions need evidence before you invest in a build.";
  return "Treat this as an early hypothesis and validate the basics first.";
}

function scoreIdea(form: IdeaForm): IdeaResult {
  const selections: Record<CategoryId, RatingOption | undefined> = {
    problem: ratingFor(problemOptions, form.problemClarity),
    audience: ratingFor(audienceOptions, form.audienceFocus),
    competition: ratingFor(competitionOptions, form.competition),
    monetisation: ratingFor(monetisationOptions, form.monetisation),
    "build-effort": ratingFor(buildOptions, form.buildEffort),
  };

  const categories = rubric.map((category): CategoryResult => {
    const rating = selections[category.id]?.rating ?? 0;
    return {
      id: category.id,
      label: category.label,
      maximum: category.weight,
      points: Math.round((category.weight * rating) / 5),
      note: selections[category.id]?.label ?? "Not assessed.",
      risk: risks[category.id],
    };
  });

  const total = categories.reduce((sum, category) => sum + category.points, 0);
  const weakest = categories.reduce((lowest, category) =>
    category.points / category.maximum < lowest.points / lowest.maximum ? category : lowest,
  );

  return {
    total,
    verdict: verdictFor(total),
    categories,
    weakest,
    biggestRisk: weakest.risk,
  };
}

export function AppIdeaValidator() {
  const [form, setForm] = useState<IdeaForm>(initialForm);
  const [showResult, setShowResult] = useState(false);
  const resultRef = useRef<HTMLElement>(null);

  function updateField<Key extends keyof IdeaForm>(key: Key, value: IdeaForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowResult(true);
    window.requestAnimationFrame(() => resultRef.current?.focus());
  }

  const result = scoreIdea(form);

  return (
    <div>
      <form onSubmit={handleSubmit} className="rounded-[26px] border border-line bg-card p-5 sm:p-8">
        <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">Describe the idea</h3>
        <p className="mt-2 text-sm leading-6 text-body">Use your own current knowledge. The tool does not research customers, competitors or app stores.</p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="One-line idea (required)" className="sm:col-span-2" hint="State what the app does and for whom, without a feature list.">
            <input
              id="app-idea"
              className="field"
              value={form.idea}
              onChange={(event) => updateField("idea", event.target.value)}
              placeholder="[FILL IN: one-line app idea]"
              autoComplete="off"
              required
            />
          </Field>

          <Field label="Target user (required)" hint="Name a specific group and the situation in which they need the app.">
            <input
              id="app-target-user"
              className="field"
              value={form.targetUser}
              onChange={(event) => updateField("targetUser", event.target.value)}
              placeholder="[FILL IN: target user]"
              autoComplete="off"
              required
            />
          </Field>

          <Field label="Monetisation (required)">
            <select id="app-monetisation" className="field" value={form.monetisation} onChange={(event) => updateField("monetisation", event.target.value)} required>
              <option value="" disabled>Select a revenue path</option>
              {monetisationOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </Field>

          <Field label="Problem it solves (required)" className="sm:col-span-2" hint="Explain the recurring problem and its impact in time, money, effort or risk. Do not claim evidence you do not have.">
            <textarea
              id="app-problem"
              className="field min-h-32 resize-y"
              value={form.problem}
              onChange={(event) => updateField("problem", event.target.value)}
              placeholder="[FILL IN: specific problem and impact]"
              rows={4}
              required
            />
          </Field>

          <Field label="Platforms (required)" hint="Platforms inform your build-effort estimate; they do not add separate points.">
            <select id="app-platforms" className="field" value={form.platforms} onChange={(event) => updateField("platforms", event.target.value)} required>
              <option value="" disabled>Select platforms</option>
              <option value="ios">iOS</option>
              <option value="android">Android</option>
              <option value="both">Both iOS and Android</option>
            </select>
          </Field>

          <Field label="Problem clarity self-rating (required)" hint="Rate the evidence behind the problem, not how exciting the idea sounds.">
            <select id="app-problem-rating" className="field" value={form.problemClarity} onChange={(event) => updateField("problemClarity", event.target.value)} required>
              <option value="" disabled>Select a self-rating</option>
              {problemOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </Field>

          <Field label="Audience self-rating (required)" hint="A high rating means you can identify and speak to real members of this group.">
            <select id="app-audience-rating" className="field" value={form.audienceFocus} onChange={(event) => updateField("audienceFocus", event.target.value)} required>
              <option value="" disabled>Select a self-rating</option>
              {audienceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </Field>

          <Field label="Competition self-assessment (required)" hint="Review direct and indirect alternatives first. Choose “not assessed” if you have not done that.">
            <select id="app-competition" className="field" value={form.competition} onChange={(event) => updateField("competition", event.target.value)} required>
              <option value="" disabled>Select an honest assessment</option>
              {competitionOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </Field>

          <Field label="Build-effort self-assessment (required)" hint="Estimate a useful first version relative to your current skills, available time and team.">
            <select id="app-build-effort" className="field" value={form.buildEffort} onChange={(event) => updateField("buildEffort", event.target.value)} required>
              <option value="" disabled>Select an honest estimate</option>
              {buildOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </Field>
        </div>

        <details className="mt-7 rounded-2xl border border-line bg-white p-5">
          <summary className="cursor-pointer text-sm font-semibold text-teal-900">How the 100-point rubric works</summary>
          <div className="mt-4 text-sm leading-7 text-body">
            <p>Each category score = rating ÷ 5 × category weight. Competition and build effort allow 0/5 for an honest “not assessed”. The five maximum scores total 100.</p>
            <ul className="mt-4 space-y-3">
              {rubric.map((category) => (
                <li key={category.id} className="rounded-xl bg-card px-4 py-3">
                  <span className="font-semibold text-ink">{category.label}: {category.weight} points.</span> {category.basis}
                </li>
              ))}
            </ul>
            <p className="mt-4">Monetisation points reflect only the stated revenue-path assumption. They do not estimate willingness to pay, ad revenue, retention or market size.</p>
          </div>
        </details>

        <button type="submit" className={`${primaryButtonClass} mt-7 w-full sm:w-auto`}>Calculate my score</button>
      </form>

      {showResult && (
        <section ref={resultRef} tabIndex={-1} aria-label="App idea rubric result" className="mt-8 scroll-mt-6 rounded-[22px]">
          <ResultPanel title="Your self-assessed rubric score">
            <div className="flex flex-col gap-2 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-body">Total</p>
                <p className="mt-1 text-5xl font-bold tracking-[-0.05em] text-teal-900">{result.total}<span className="text-xl text-body">/100</span></p>
              </div>
              <p className="max-w-md text-sm font-semibold leading-6 text-teal-900 sm:text-right">{result.verdict}</p>
            </div>

            <ul className="mt-6 space-y-5">
              {result.categories.map((category) => (
                <li key={category.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">{category.label}</p>
                    <p className="font-mono text-xs font-semibold text-teal-800">{category.points}/{category.maximum}</p>
                  </div>
                  <meter className="mt-2 h-2 w-full accent-teal-600" min={0} max={category.maximum} value={category.points} aria-label={`${category.label}: ${category.points} out of ${category.maximum}`}>
                    {category.points} out of {category.maximum}
                  </meter>
                  <p className="mt-2 text-xs leading-5 text-body">{category.note}</p>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4">
                <p className="field-label">Weakest area</p>
                <p className="text-sm font-semibold text-ink">{result.weakest.label} — {result.weakest.points}/{result.weakest.maximum}</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="field-label">Single biggest risk</p>
                <p className="text-sm leading-6 text-body">{result.biggestRisk}</p>
              </div>
            </div>

            <StatusMessage>This is a transparent self-assessment, not market proof. Test the weakest assumption with real user evidence before treating the score as a decision.</StatusMessage>
          </ResultPanel>
        </section>
      )}
    </div>
  );
}
