export const homeProblems = [
  { title: "An idea, but no app", description: "The feature list keeps growing, but the first useful customer journey has not been defined." },
  { title: "An app, but no users", description: "A build exists, yet the onboarding, store listing and first-run experience have not been tested with real people." },
  { title: "A backend that keeps breaking", description: "Authentication, data and deployments are treated separately, so small changes create expensive failures." },
  { title: "An AI feature nobody uses", description: "The model was added before the user task, fallback behaviour and quality checks were agreed." },
] as const;

export const connectedBuild = [
  { number: "01", title: "Idea", description: "Define the user, problem and smallest useful release." },
  { number: "02", title: "Design", description: "Map the screens, data and decisions before styling." },
  { number: "03", title: "Build", description: "Implement the app, backend and integrations in reviewable steps." },
  { number: "04", title: "Launch & measure", description: "Prepare stores, observe real behaviour and agree the next priority." },
] as const;

export const homeCapabilities = [
  {
    number: "01",
    eyebrow: "App development",
    title: "A first release people can actually use.",
    description: "React Native development for iOS and Android, with clear navigation, practical offline states and a release path that includes real-device testing.",
    points: ["One shared codebase, platform-specific testing", "Push notifications, payments and integrations", "Play Store and App Store submission support"],
    href: "/services/app-development",
    visual: "app",
  },
  {
    number: "02",
    eyebrow: "Backend & APIs",
    title: "The part behind the screen, made dependable.",
    description: "Authentication, databases, APIs and deployments designed around the product's real data and access patterns — not a stack chosen by habit.",
    points: ["Node.js, Firebase or Supabase options", "Role-based access and validated APIs", "Deployment notes and a maintainable handover"],
    href: "/services/backend-apis",
    visual: "backend",
  },
  {
    number: "03",
    eyebrow: "AI apps",
    title: "AI with a job to do.",
    description: "Chat, voice, vision or media features with a documented model choice, useful evaluation examples and a fallback for when the model is wrong or unavailable.",
    points: ["Model, provider and cost decision record", "Output validation and safe fallbacks", "Evaluation examples instead of hype"],
    href: "/services/ai-apps",
    visual: "ai",
  },
] as const;

export const principles = [
  { title: "Clear communication", description: "Progress, decisions and blockers are explained in language the client can act on." },
  { title: "Agreed priorities", description: "The first release is explicit. New ideas do not silently become scope." },
  { title: "Client-owned accounts", description: "Domains, stores, profiles and infrastructure stay under the client's control." },
  { title: "Evidence with context", description: "Measurements carry a source, period and limitation. A screenshot is not a result chart." },
] as const;

export const scopeOptions = [
  { number: "01", title: "One core screen", description: "Clarify or prototype a single important user journey before a full build." },
  { number: "02", title: "Several connected screens", description: "Build a focused workflow with navigation, data and meaningful empty/error states." },
  { number: "03", title: "A full app release", description: "Connect the product, backend, integrations, testing and release preparation." },
  { number: "04", title: "Store listing & ASO basics", description: "Prepare accurate assets, listing copy and a submission checklist without download promises." },
] as const;

export const deliveryProcess = [
  { number: "01", title: "Audit & understand", description: "Review the existing product, constraints, users and evidence." },
  { number: "02", title: "Prioritise & agree", description: "Separate release blockers from later improvements and define acceptance checks." },
  { number: "03", title: "Build & implement", description: "Ship reviewable increments and keep dependencies visible." },
  { number: "04", title: "Measure & refine", description: "Observe real behaviour, document limits and choose the next useful change." },
] as const;

export const measurementCards = [
  { title: "Work completed", description: "What changed, when it changed and which acceptance checks passed." },
  { title: "Visibility", description: "Search exposure or AI observations with the platform, prompt and date attached." },
  { title: "User actions", description: "Meaningful steps such as account creation, requests or store visits — not vanity totals." },
  { title: "Next priorities", description: "What the evidence supports, what remains uncertain and what to test next." },
] as const;

export const homeFaqs = [
  { question: "What kind of projects do you take on?", answer: "React Native apps, backend and API work, practical AI features, Next.js websites and local-search improvements. A focused review can come before a larger build." },
  { question: "Can you work with my existing developer?", answer: "Yes. Responsibilities and review points can be divided clearly. Your business should keep control of its accounts and infrastructure." },
  { question: "Do you guarantee app-store approval, rankings or downloads?", answer: "No. Stores and platforms control approval and discovery. The work focuses on tested implementation, accurate information and measurable product behaviour." },
  { question: "How do you choose an AI model?", answer: "The task, data requirements, output quality, latency, cost and provider terms all matter. The recommendation should include the trade-offs and a fallback plan." },
  { question: "What does a project cost?", answer: "Fees are agreed in a written proposal after reviewing the scope. There are no public fixed packages or invented prices." },
  { question: "Do you work remotely across Pakistan?", answer: "Yes. Collaboration is remote across Pakistan and worldwide. No walk-in office is claimed in any city." },
] as const;
