export type City = {
  slug: string;
  name: string;
  angle: string;
  summary: string;
  briefQuestion: string;
  concepts: readonly { title: string; description: string }[];
  problems: readonly string[];
  useCases: readonly string[];
  exercise: string;
  faqs: readonly { question: string; answer: string }[];
};

export const cities: readonly City[] = [
  {
    slug: "lahore", name: "Lahore", angle: "From an idea to a launched app",
    summary: "Shape the first release around the customer journey, then make the product ready for real devices and store review.",
    briefQuestion: "Can a first-time user understand the core value before signing up?",
    concepts: [
      { title: "Discovery", description: "Make the product promise specific enough for the right visitor to recognise their need." },
      { title: "Decision", description: "Show the flow, scope and trust signals before asking for a larger commitment." },
      { title: "Launch", description: "Test the release path, store assets and backend dependencies as one connected system." },
    ],
    problems: ["A feature list without a clear first user journey", "A prototype that cannot survive real devices or poor connectivity", "Store submission treated as an afterthought"],
    useCases: ["Customer-facing mobile apps", "Booking and appointment products", "Education and training apps", "Service-business websites and portals"],
    exercise: "Write the first five screens a new user should see. If the value is still unclear, simplify the release before adding more features.",
    faqs: [
      { question: "Do you have an office in Lahore?", answer: "No. Collaboration is remote, with no walk-in office claimed in Lahore." },
      { question: "Can we start with only the app scope?", answer: "Yes. Backend, AI or store work can be added when the product needs it; the scope follows the agreed release." },
    ],
  },
  {
    slug: "karachi", name: "Karachi", angle: "The right app for the right audience",
    summary: "For multi-team or multi-branch products, define roles, routing and data boundaries before building more screens.",
    briefQuestion: "Which genuine team, branch or role is responsible for this request?",
    concepts: [
      { title: "Identity", description: "Define user roles, branch ownership and the source of truth for each record." },
      { title: "Routing", description: "Make sure requests reach the correct team with clear status and escalation paths." },
      { title: "Consistency", description: "Keep shared product behaviour consistent without hiding real operational differences." },
    ],
    problems: ["Every branch using a different workflow", "Unclear ownership of requests and records", "One app trying to serve incompatible user roles"],
    useCases: ["Multi-branch service apps", "Operations and field-team tools", "Agency client portals", "Logistics and dispatch products"],
    exercise: "Draw one request from submission to resolution. Label the responsible role at every step and remove any unowned handoff.",
    faqs: [
      { question: "Do you have an office in Karachi?", answer: "No. Karachi projects are handled remotely; there is no local walk-in office." },
      { question: "Can separate branches share one backend?", answer: "Yes, if the data model and permissions reflect the real operating model. Shared infrastructure does not require exposing every branch's data to every user." },
    ],
  },
  {
    slug: "islamabad", name: "Islamabad", angle: "Explain the product before the first build",
    summary: "Turn a B2B or SaaS idea into a clear product brief, integration map and testable first release.",
    briefQuestion: "Can a prospect identify the deliverable, integration and decision-maker before the first call?",
    concepts: [
      { title: "Expertise", description: "Explain the technical approach in language that supports a sound buying decision." },
      { title: "Clarity", description: "Separate the core product from optional integrations, custom workflows and future ideas." },
      { title: "Qualification", description: "Identify the decision, constraints and evidence needed before implementation starts." },
    ],
    problems: ["A broad SaaS idea with no prioritised workflow", "Integrations assumed before their constraints are known", "Technical claims without a testable acceptance criterion"],
    useCases: ["B2B SaaS products", "Consultancy and agency portals", "Workflow automation tools", "Technical marketing websites"],
    exercise: "Write a one-page brief with the user, workflow, integration, acceptance check and explicit non-goals. Remove anything that does not support the first release.",
    faqs: [
      { question: "Do you have an office in Islamabad?", answer: "No. Work is remote and there is no walk-in office in Islamabad." },
      { question: "Can you help scope a SaaS product before development?", answer: "Yes. A product-flow and technical review can define the first useful release without committing to every future feature." },
    ],
  },
  {
    slug: "rawalpindi", name: "Rawalpindi", angle: "Make the scope understandable",
    summary: "Clarify service areas, user locations and twin-city workflows so the product reflects how the business actually operates.",
    briefQuestion: "Is the customer visiting a premises, booking remotely or receiving an on-site service?",
    concepts: [
      { title: "Coverage", description: "Represent genuine service areas instead of adding locations only for search keywords." },
      { title: "Customer route", description: "Make the next action clear whether it is a visit, booking, call or delivery request." },
      { title: "Boundaries", description: "Define where Rawalpindi and Islamabad workflows are shared and where they genuinely differ." },
    ],
    problems: ["Unclear service-area and premises information", "Customers choosing the wrong enquiry route", "Twin-city coverage represented as fictional branches"],
    useCases: ["On-site repair and maintenance", "Home-service booking apps", "Local professional services", "Click-and-collect products"],
    exercise: "Compare the customer routes for a premises visit and an on-site request. Each route needs a clear location rule, confirmation and responsible contact.",
    faqs: [
      { question: "Do you have an office in Rawalpindi?", answer: "No. Collaboration is remote; no Rawalpindi walk-in office is claimed." },
      { question: "Should we create separate profiles for Islamabad and Rawalpindi?", answer: "Only genuine eligible locations should have profiles. Service-area pages do not justify extra addresses or duplicate listings." },
    ],
  },
  {
    slug: "faisalabad", name: "Faisalabad", angle: "Separate a product idea from a service business",
    summary: "Distinguish a repeatable software product from a service delivered manually, then choose the right first build.",
    briefQuestion: "Is the customer buying a product, requesting a service or trying to understand a wider buying decision?",
    concepts: [
      { title: "Product intent", description: "Identify the repeatable task that software can improve without ignoring the human service around it." },
      { title: "Service scope", description: "Define what the team delivers, configures or advises on before automating it." },
      { title: "Buying decision", description: "Give local and wider buyers the right level of detail for their decision." },
    ],
    problems: ["A manual service described as a software product too early", "Quotation requests missing the information the team needs", "One message trying to serve individual and business buyers"],
    useCases: ["B2B ordering and quotation tools", "Technical service portals", "Manufacturer catalogues", "Operational workflow apps"],
    exercise: "List the steps in one customer request. Mark each as product, service or decision. Only repeatable product steps belong in the first software scope.",
    faqs: [
      { question: "Do you have an office in Faisalabad?", answer: "No. Faisalabad work is remote, with no local walk-in office." },
      { question: "Can you build a quotation or ordering portal?", answer: "Yes, after the data, approvals and user roles are clear. A portal should support the real service process rather than replace it by assumption." },
    ],
  },
  {
    slug: "multan", name: "Multan", angle: "Answer the question before the first call",
    summary: "Make WhatsApp-first enquiries more useful by answering the common question, setting expectations and capturing the right context.",
    briefQuestion: "Which question can the product or page answer before the first call or WhatsApp message?",
    concepts: [
      { title: "Local discovery", description: "Explain the actual service and customer route before asking for contact details." },
      { title: "Human questions", description: "Resolve common questions in the interface, while keeping a clear route to a person." },
      { title: "Clear first call", description: "Collect the minimum context needed for a useful response without long forms." },
    ],
    problems: ["Repeated basic questions before an enquiry can be answered", "WhatsApp messages without enough project context", "A contact page that hides the real next step"],
    useCases: ["Appointment-led services", "Education and training providers", "Professional advisory services", "WhatsApp-first local businesses"],
    exercise: "Review your last ten common customer questions. Put the five most repeated answers where users see them before they contact you.",
    faqs: [
      { question: "Do you have an office in Multan?", answer: "No. Collaboration is remote and there is no walk-in office in Multan." },
      { question: "Can the product support WhatsApp enquiries?", answer: "Yes. A clear WhatsApp route can be included, but the business must provide the real number and agree how enquiries are handled." },
    ],
  },
  {
    slug: "bahawalpur", name: "Bahawalpur", angle: "Help a first-time client decide",
    summary: "Make a new product or website easy to understand, evaluate and enquire about without relying on local familiarity.",
    briefQuestion: "Can a first-time visitor understand what is available, who it is for and what happens next?",
    concepts: [
      { title: "Be found", description: "Create a clear page or listing that reflects the real service and audience." },
      { title: "Be understood", description: "Explain the offer, constraints and process in plain language." },
      { title: "Be contacted", description: "Offer the right contact route with enough context for a useful first reply." },
    ],
    problems: ["Experienced staff assuming visitors already understand the offer", "Important conditions hidden until the first call", "No clear next step for a first-time customer"],
    useCases: ["Customer-facing service apps", "Education and community services", "Appointment-based businesses", "First business websites"],
    exercise: "Ask someone unfamiliar with the business to explain your offer after thirty seconds on the homepage. Note every question they still need to ask.",
    faqs: [
      { question: "Do you have an office in Bahawalpur?", answer: "No. Work is remote and no local walk-in office is claimed." },
      { question: "Can a first-time client start with a small review?", answer: "Yes. A focused review can identify the smallest useful next step before a larger build is agreed." },
    ],
  },
  {
    slug: "gujranwala", name: "Gujranwala", angle: "Turn a vague request into a clear build brief",
    summary: "Translate what a team supplies, installs, repairs or advises on into a specific product requirement and quote-ready brief.",
    briefQuestion: "What exactly is being supplied, installed, repaired or advised on — and what information is needed to quote it?",
    concepts: [
      { title: "Requirement", description: "Describe the actual task and output rather than a broad request for an app or website." },
      { title: "Destination", description: "Connect the searched service to a page or flow that collects the right information." },
      { title: "Actionable brief", description: "Define scope, constraints and acceptance checks before development or quotation." },
    ],
    problems: ["Requests such as 'make an app' without a workflow", "No shared definition of what the finished product must do", "Quotation decisions made before constraints are visible"],
    useCases: ["Repair and installation services", "B2B product catalogues", "Quote-request workflows", "Technical service websites"],
    exercise: "Complete this sentence: 'The finished product must help [user] do [task] so that [outcome].' Then list the information required to start.",
    faqs: [
      { question: "Do you have an office in Gujranwala?", answer: "No. Gujranwala projects are handled remotely, with no local walk-in office." },
      { question: "Can you turn an existing service process into a product brief?", answer: "Yes. The first step is documenting the real workflow, information and constraints before recommending software." },
    ],
  },
  {
    slug: "sialkot", name: "Sialkot", angle: "One business, two audiences",
    summary: "Separate local customer needs from wider or export-buyer decisions while keeping the underlying business facts consistent.",
    briefQuestion: "Which person needs local service information, and which person needs product or export-buying information?",
    concepts: [
      { title: "Local audience", description: "Support nearby customers with accurate service, contact and fulfilment information." },
      { title: "Wider buyer", description: "Give trade or export buyers the specifications, process and evidence needed for a buying decision." },
      { title: "Shared facts", description: "Keep identity, product details and contact information consistent across both routes." },
    ],
    problems: ["Local and export visitors landing on the same unclear page", "Product specifications scattered across documents and messages", "Inconsistent business details across directories and buyer materials"],
    useCases: ["Manufacturer and exporter catalogues", "B2B enquiry portals", "Local service websites", "Product-document and lead-routing systems"],
    exercise: "Create two audience rows: local customer and wider buyer. Give each a distinct question, page, next action and success signal.",
    faqs: [
      { question: "Do you have an office in Sialkot?", answer: "No. Collaboration is remote; there is no Sialkot walk-in office." },
      { question: "Can one website serve local and export buyers?", answer: "Yes. Clear audience routes can share accurate business facts while presenting different information and next steps." },
    ],
  },
];

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}
