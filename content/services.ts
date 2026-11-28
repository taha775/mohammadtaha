export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: "phone" | "server" | "sparkles" | "search" | "answer" | "code";
  problem: string;
  description: string;
  includes: readonly string[];
  process: readonly { title: string; description: string }[];
  deliverables: readonly string[];
  faqs: readonly { question: string; answer: string }[];
};

export const services: readonly Service[] = [
  {
    slug: "app-development",
    number: "01",
    title: "React Native App Development",
    shortTitle: "App Development",
    icon: "phone",
    problem: "You have an app idea, but no reliable path from first screen to store submission.",
    description:
      "iOS and Android apps from one React Native codebase, with the navigation, offline behaviour, notifications and integrations your product actually needs.",
    includes: [
      "Product flow and screen inventory before development starts",
      "React Native interfaces for iOS and Android",
      "Navigation, local storage and practical offline states",
      "Push notifications, payments and third-party integrations",
      "Backend connection, error handling and release preparation",
      "Play Store and App Store submission support, plus ASO basics",
    ],
    process: [
      { title: "Define the flow", description: "Agree the audience, core journey, screens and what belongs in the first release." },
      { title: "Build the core", description: "Implement the product in reviewable increments with a working backend connection." },
      { title: "Prepare the release", description: "Test real devices, resolve release blockers and prepare store assets and listing basics." },
    ],
    deliverables: ["Agreed screen and feature scope", "Testable React Native build", "Store submission checklist", "Handover and next-priority list"],
    faqs: [
      { question: "Can one codebase cover iOS and Android?", answer: "Yes. React Native shares most product code, while platform-specific behaviour and store requirements still need testing." },
      { question: "Can you connect an existing backend?", answer: "Yes, after reviewing its API, authentication and deployment constraints. Backend repairs can be scoped separately." },
      { question: "Do you guarantee app-store approval or downloads?", answer: "No. Store decisions and user adoption are outside a developer's control. The work focuses on a tested, compliant submission." },
    ],
  },
  {
    slug: "backend-apis",
    number: "02",
    title: "Backend & API Development",
    shortTitle: "Backend & APIs",
    icon: "server",
    problem: "Your app works in a demo, but authentication, data or deployments keep breaking in real use.",
    description:
      "Practical backend systems using Node.js, Firebase or Supabase, with clear data models, documented APIs and deployment choices that fit the product.",
    includes: [
      "Authentication, roles and access rules",
      "Database and data-model design",
      "REST APIs with validation and useful errors",
      "File uploads and storage configuration",
      "Admin workflows and operational safeguards",
      "Deployment, environment setup and technical handover",
    ],
    process: [
      { title: "Inspect the system", description: "Review current data, APIs, access patterns and the failures that matter." },
      { title: "Agree priorities", description: "Separate release blockers from improvements and define acceptance checks." },
      { title: "Implement and verify", description: "Ship the agreed changes, test critical paths and document the operating model." },
    ],
    deliverables: ["System and data-flow summary", "Prioritised implementation plan", "Tested API or backend changes", "Deployment and handover notes"],
    faqs: [
      { question: "Which backend stack do you use?", answer: "The choice depends on the product. Node.js, Firebase and Supabase are common options; the recommendation follows the data, team and hosting requirements." },
      { question: "Can you fix an existing backend?", answer: "Yes. A review comes first so the scope describes observed issues rather than promising a rewrite before it is needed." },
      { question: "Will you ask for production passwords?", answer: "No. Access should use appropriate role-based permissions. Never put passwords or secret keys in an enquiry." },
    ],
  },
  {
    slug: "ai-apps",
    number: "03",
    title: "AI Apps & Integration",
    shortTitle: "AI Apps",
    icon: "sparkles",
    problem: "An AI feature sounds impressive, but nobody has defined where the model fits or how it will behave.",
    description:
      "Useful AI features with a clear model choice, fallback behaviour, cost awareness and a product reason to exist — not AI added for a headline.",
    includes: [
      "Feature definition and a non-AI baseline",
      "Model selection with source, capability and cost notes",
      "Chat, voice, vision or media-generation integration",
      "Prompt design, output validation and safe fallbacks",
      "Latency, usage-limit and error-state handling",
      "Evaluation examples and a plan for monitoring quality",
    ],
    process: [
      { title: "Find the use case", description: "Define the user task, expected output and what happens when the model is wrong or unavailable." },
      { title: "Prototype the model path", description: "Compare suitable providers or models and test the integration against real examples." },
      { title: "Build and evaluate", description: "Implement guardrails, measure useful behaviour and refine before release." },
    ],
    deliverables: ["Model and provider decision record", "Working AI feature prototype", "Fallback and cost controls", "Evaluation examples and limitations"],
    faqs: [
      { question: "Which AI model should the feature use?", answer: "That depends on the task, data requirements, latency, budget and provider terms. A short decision record should explain the choice and trade-offs." },
      { question: "Can you guarantee the AI output is always correct?", answer: "No. AI output can be wrong or inconsistent, so product design needs validation, user controls and fallbacks appropriate to the risk." },
      { question: "Do you send private data to a model by default?", answer: "No. Data flow and provider terms must be reviewed before implementation. Sensitive information should not be pasted into an enquiry." },
    ],
  },
  {
    slug: "local-seo",
    number: "04",
    title: "Local SEO & Business Profile",
    shortTitle: "Local SEO",
    icon: "search",
    problem: "People search for your service, but your website, business profile and listings tell different stories.",
    description:
      "A connected local-search plan across your website, Google Business Profile and relevant listings — including eligibility, ownership and measurement from the start.",
    includes: [
      "Search intent and competitor review",
      "Service pages, internal links and technical search foundations",
      "Google Business Profile eligibility, categories, services and contact alignment",
      "Citation cleanup and duplicate-listing review",
      "Genuine photos, review-request wording and response guidance",
      "Meaningful-action definitions and a practical reporting record",
    ],
    process: [
      { title: "Review the signals", description: "Inspect the public website, profile and selected listings for conflicting or missing information." },
      { title: "Correct the priority issues", description: "Agree the changes, responsible person and dependencies before implementation." },
      { title: "Maintain and measure", description: "Record changes and separate completed work from visibility, visits and confirmed enquiries." },
    ],
    deliverables: ["Prioritised local-search review", "Profile and website correction list", "Citation action and verification log", "Measurement plan with stated limits"],
    faqs: [
      { question: "Do you guarantee a Maps position?", answer: "No. Google controls local results. Work is scoped around accurate information, useful pages and measurable improvements, not a guaranteed rank." },
      { question: "Can you work with my existing developer?", answer: "Yes. Responsibilities and access can be divided clearly, while your business keeps ownership of its accounts." },
      { question: "Does every business qualify for a Google Business Profile?", answer: "No. Eligibility depends on the real operating model. Online-only or hidden businesses should not invent an address or create duplicate profiles." },
    ],
  },
  {
    slug: "aeo-geo",
    number: "05",
    title: "AEO & GEO",
    shortTitle: "AEO & GEO",
    icon: "answer",
    problem: "Your pages describe what you do, but do not answer the questions customers and AI systems need to resolve.",
    description:
      "Answer-led content built around the Question → Answer → Evidence → Next step model, with honest observation of AI search rather than promises of citations.",
    includes: [
      "Customer-question research and answer mapping",
      "Clear service explanations with supporting evidence",
      "Consistent business facts across owned channels",
      "Structured information that matches visible content",
      "Dated platform observations with exact prompts and sources",
      "Implementation review and refinement based on evidence",
    ],
    process: [
      { title: "Map the questions", description: "Identify the real decisions behind searches and distinguish facts from assumptions." },
      { title: "Improve the answers", description: "Make key pages easier to understand, cite and act on." },
      { title: "Observe and refine", description: "Record platform behaviour over time without treating a single appearance as stable visibility." },
    ],
    deliverables: ["Question and answer map", "Content and evidence recommendations", "Structured-data review", "Dated AI-visibility observation record"],
    faqs: [
      { question: "Can you guarantee an AI recommendation?", answer: "No. AI platforms control their answers and sources. Useful, well-supported information may be easier to understand and reference, but inclusion cannot be purchased or promised." },
      { question: "Is llms.txt required?", answer: "No single file guarantees AI visibility. Platform access rules differ, so recommendations should match the actual platform rather than a universal trick." },
      { question: "Can this improve existing pages?", answer: "Yes. Improving existing explanations is often more useful than publishing many thin pages." },
    ],
  },
  {
    slug: "web-development",
    number: "06",
    title: "Next.js Web Development",
    shortTitle: "Web Development",
    icon: "code",
    problem: "Your website is slow, hard to update or does not explain the product clearly enough to earn the next action.",
    description:
      "Fast marketing websites and web applications with Next.js, TypeScript and Tailwind CSS, built around clear content, accessibility and maintainable components.",
    includes: [
      "Information architecture and conversion-focused page structure",
      "Responsive Next.js and TypeScript implementation",
      "Reusable interface components and typed content",
      "Metadata, canonical URLs, sitemap and structured data",
      "Accessible navigation, forms, focus states and semantic HTML",
      "Performance checks and deployment handover",
    ],
    process: [
      { title: "Clarify the site", description: "Agree the audience, pages, content responsibilities and primary actions." },
      { title: "Build in sections", description: "Implement responsive components and review each meaningful page." },
      { title: "Test and hand over", description: "Verify links, forms, metadata, accessibility basics and production output." },
    ],
    deliverables: ["Responsive website or web app", "Reusable component system", "SEO and accessibility foundation", "Deployment and maintenance notes"],
    faqs: [
      { question: "Can you redesign an existing website?", answer: "Yes. The review should identify what can be retained, what needs rewriting and which technical changes are necessary." },
      { question: "Will the site be fast on mobile?", answer: "Performance is part of the implementation and verification, but a specific Lighthouse score should be measured on the deployed site rather than promised in advance." },
      { question: "Can I update the content myself?", answer: "That depends on the agreed editing workflow. Version one can stay in typed content files without adding a CMS or database." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
