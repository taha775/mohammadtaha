export type Project = {
  slug: string;
  title: string;
  category: "Apps" | "AI" | "Web" | "SEO";
  summary: string;
  role: string;
  reportedPeriod: string;
  source: string;
  outcome: string;
  workstreams: readonly string[];
  limits: readonly string[];
};

// Add only real, approved projects. The page intentionally renders an empty
// library until Taha supplies a title, evidence, measurement period and source.
export const projects: readonly Project[] = [];

export const ownedWebsites = [
  { name: "gramstocups.tech", url: "https://gramstocups.tech", note: "Website listed in the project brief; detailed role and results to be supplied." },
  { name: "classrooomscreens.com", url: "https://classrooomscreens.com", note: "Website listed in the project brief; detailed role and results to be supplied." },
  { name: "make1mmillionaire.us", url: "https://make1mmillionaire.us", note: "Website listed in the project brief; detailed role and results to be supplied." },
] as const;

export const apps: readonly {
  name: string;
  platform: string;
  description: string;
  storeUrl: string;
  stack: readonly string[];
  screenshot: string;
}[] = [];

export const journalDrafts = [
  {
    slug: "react-native-release-checklist",
    title: "A practical React Native release checklist",
    category: "App development",
    excerpt: "[FILL IN — draft article text and real project examples before publishing.]",
  },
  {
    slug: "choosing-an-ai-model-for-an-app-feature",
    title: "Choosing an AI model for an app feature",
    category: "AI apps",
    excerpt: "[FILL IN — draft article text, tested examples and sources before publishing.]",
  },
] as const;
