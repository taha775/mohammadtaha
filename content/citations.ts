export type CitationEntry = {
  name: string;
  purpose: string;
  cost: "Free" | "Free + paid" | "Paid" | "Confirm fees" | "Commercial terms" | "Membership" | "Data-based inclusion";
  suitable: string;
  url?: string;
};

export type CitationGroup = {
  title: string;
  description: string;
  entries: readonly CitationEntry[];
};

// Carried from the supplied 24 November 2026 review pack. Cost, eligibility and
// URLs must be re-verified on the official platform before publication or use.
export const citationGroups: readonly CitationGroup[] = [
  {
    title: "Core profiles",
    description: "Start with the profiles that directly describe the business and its public identity.",
    entries: [
      { name: "Google Business Profile", purpose: "Local business identity and customer actions", cost: "Free", suitable: "Eligible local and service-area businesses", url: "https://www.google.com/business/" },
      { name: "Bing Places", purpose: "Bing local business listing", cost: "Free", suitable: "Businesses with a public local presence", url: "https://www.bingplaces.com/" },
      { name: "Facebook Business Page", purpose: "Business identity, updates and contact", cost: "Free + paid", suitable: "Businesses maintaining a public Facebook presence" },
      { name: "LinkedIn Company Page", purpose: "Professional company identity and hiring", cost: "Free + paid", suitable: "B2B, agencies and professional services" },
      { name: "Brownbook", purpose: "General web business directory", cost: "Free + paid", suitable: "Businesses seeking an additional public listing", url: "https://www.brownbook.net/" },
      { name: "Trustpilot", purpose: "Consumer review platform", cost: "Free + paid", suitable: "Businesses eligible under Trustpilot's current rules", url: "https://www.trustpilot.com/business" },
    ],
  },
  {
    title: "Pakistan directories",
    description: "Check eligibility, moderation and maintenance requirements before creating a listing.",
    entries: [
      { name: "Lookup.pk", purpose: "Pakistan business search", cost: "Free + paid", suitable: "Public-facing Pakistani businesses" },
      { name: "PakBD", purpose: "Pakistan business directory", cost: "Confirm fees", suitable: "Businesses seeking a directory presence" },
      { name: "B2C.com.pk", purpose: "Pakistan business discovery", cost: "Confirm fees", suitable: "Consumer-facing businesses" },
      { name: "Rehbar.pk", purpose: "Pakistan business listings", cost: "Confirm fees", suitable: "Local service businesses" },
      { name: "BusinessList.pk", purpose: "Pakistan business directory", cost: "Paid", suitable: "Businesses evaluating a paid listing" },
      { name: "BusinessListing.pk", purpose: "Business listing directory", cost: "Confirm fees", suitable: "Public business information" },
      { name: "Pakistan Business Journal", purpose: "Business news and directory", cost: "Confirm fees", suitable: "Companies with public business information" },
      { name: "FindPK Yellow Pages", purpose: "Pakistan yellow-pages style directory", cost: "Confirm fees", suitable: "Businesses with public contact details" },
      { name: "Ypages.pk", purpose: "Pakistan business directory", cost: "Confirm fees", suitable: "Local businesses and services" },
      { name: "BizBranches.pk", purpose: "Branch and business discovery", cost: "Confirm fees", suitable: "Businesses with genuine public locations" },
      { name: "ListPak", purpose: "Pakistan business listings", cost: "Confirm fees", suitable: "Public-facing businesses" },
      { name: "AtaPata.pk", purpose: "Local business discovery", cost: "Confirm fees", suitable: "Eligible local businesses" },
      { name: "Haaniam", purpose: "Business discovery platform", cost: "Confirm fees", suitable: "Businesses checking current eligibility" },
      { name: "SignInBiz", purpose: "Business directory", cost: "Confirm fees", suitable: "Public business listings" },
      { name: "ePages Pakistan", purpose: "Business web presence and listings", cost: "Free + paid", suitable: "Businesses evaluating a hosted presence" },
      { name: "FindNearby.pk", purpose: "Nearby business discovery", cost: "Confirm fees", suitable: "Customer-facing local businesses" },
      { name: "Green Pages PK", purpose: "Pakistan business directory", cost: "Confirm fees", suitable: "Businesses seeking category visibility" },
      { name: "Directory Pakistan", purpose: "Pakistan directory listings", cost: "Confirm fees", suitable: "Public business information" },
      { name: "Sadalist", purpose: "Business listing platform", cost: "Confirm fees", suitable: "Businesses checking current coverage" },
      { name: "Pinlo", purpose: "Local business discovery", cost: "Confirm fees", suitable: "Eligible local businesses" },
      { name: "Chartered Advisory Directory", purpose: "Professional advisory listings", cost: "Membership", suitable: "Eligible professional advisers" },
      { name: "Nishan.pk", purpose: "Pakistan business discovery", cost: "Confirm fees", suitable: "Businesses with a public offer" },
      { name: "Services Bazaar PK", purpose: "Service-business discovery", cost: "Confirm fees", suitable: "Service providers" },
      { name: "Pakistan Locale", purpose: "Local business information", cost: "Confirm fees", suitable: "Local customer-facing businesses" },
      { name: "UrduPoint Business Directory", purpose: "Urdu-language business directory", cost: "Confirm fees", suitable: "Businesses seeking Urdu-language visibility" },
      { name: "eKatlang", purpose: "Pakistan business listings", cost: "Confirm fees", suitable: "Businesses checking current eligibility" },
      { name: "Digital Commerce 360 Pakistan", purpose: "Commerce and business coverage", cost: "Commercial terms", suitable: "Eligible commerce businesses" },
    ],
  },
  {
    title: "Industry platforms",
    description: "Choose platforms where the customer already expects to find the business category.",
    entries: [
      { name: "Clutch", purpose: "B2B service reviews and listings", cost: "Free + paid", suitable: "Agencies and technology providers", url: "https://clutch.co/" },
      { name: "GoodFirms", purpose: "B2B service directory and research", cost: "Free + paid", suitable: "Agencies and development firms", url: "https://www.goodfirms.co/" },
      { name: "Sortlist", purpose: "Agency discovery and matching", cost: "Free + paid", suitable: "Agencies and consultancies", url: "https://www.sortlist.com/" },
      { name: "oladoc", purpose: "Healthcare appointment discovery", cost: "Commercial terms", suitable: "Eligible healthcare providers", url: "https://oladoc.com/" },
      { name: "Marham", purpose: "Healthcare discovery and appointments", cost: "Commercial terms", suitable: "Eligible healthcare providers", url: "https://www.marham.pk/" },
      { name: "InstaCare", purpose: "Healthcare provider discovery", cost: "Commercial terms", suitable: "Eligible healthcare providers" },
      { name: "foodpanda Pakistan", purpose: "Food ordering marketplace", cost: "Commercial terms", suitable: "Eligible food businesses", url: "https://www.foodpanda.pk/" },
      { name: "Tripadvisor", purpose: "Travel and hospitality reviews", cost: "Free + paid", suitable: "Eligible hospitality businesses", url: "https://www.tripadvisor.com/" },
      { name: "Booking.com", purpose: "Accommodation marketplace", cost: "Commercial terms", suitable: "Eligible accommodation providers", url: "https://www.booking.com/" },
      { name: "Zameen Agency Directory", purpose: "Property agency discovery", cost: "Commercial terms", suitable: "Eligible property businesses" },
      { name: "PakWheels Dealers", purpose: "Automotive dealer discovery", cost: "Commercial terms", suitable: "Eligible vehicle dealers" },
      { name: "Mustakbil", purpose: "Employment and company presence", cost: "Commercial terms", suitable: "Employers and recruitment users" },
      { name: "ROZEE.PK", purpose: "Employment and company presence", cost: "Commercial terms", suitable: "Employers and recruitment users" },
    ],
  },
  {
    title: "Trade associations",
    description: "Membership directories make sense when the business is genuinely eligible for that trade body.",
    entries: [
      { name: "TDAP Exporters Directory", purpose: "Export-sector member discovery", cost: "Membership", suitable: "Eligible exporters" },
      { name: "P@SHA", purpose: "Pakistan software industry association", cost: "Membership", suitable: "Eligible software and IT businesses" },
      { name: "SIMAP", purpose: "Pakistan automotive industry association", cost: "Membership", suitable: "Eligible automotive businesses" },
      { name: "PHMA", purpose: "Pakistan hosiery manufacturers association", cost: "Membership", suitable: "Eligible hosiery manufacturers" },
      { name: "APTMA", purpose: "Pakistan textile mills association", cost: "Membership", suitable: "Eligible textile businesses" },
      { name: "Towel Manufacturers Association", purpose: "Towel-sector trade representation", cost: "Membership", suitable: "Eligible towel manufacturers" },
      { name: "Travel Agents Association of Pakistan", purpose: "Travel trade association", cost: "Membership", suitable: "Eligible travel businesses" },
      { name: "Rice Exporters Association of Pakistan", purpose: "Rice export trade association", cost: "Membership", suitable: "Eligible rice exporters" },
    ],
  },
  {
    title: "City chambers",
    description: "Use the chamber that matches the real business registration and membership rules — not a city keyword.",
    entries: [
      { name: "LCCI", purpose: "Lahore Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Lahore businesses" },
      { name: "KCCI", purpose: "Karachi Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Karachi businesses" },
      { name: "ICCI", purpose: "Islamabad Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Islamabad businesses" },
      { name: "RCCI", purpose: "Rawalpindi Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Rawalpindi businesses" },
      { name: "FCCI", purpose: "Faisalabad Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Faisalabad businesses" },
      { name: "GCCI", purpose: "Gujranwala Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Gujranwala businesses" },
      { name: "SCCI", purpose: "Sialkot Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Sialkot businesses" },
      { name: "MCCI", purpose: "Multan Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Multan businesses" },
      { name: "BCCI", purpose: "Bahawalpur Chamber of Commerce and Industry", cost: "Membership", suitable: "Eligible Bahawalpur businesses" },
      { name: "Gujranwala Chamber of Small Traders & Small Industries", purpose: "Small-trader chamber representation", cost: "Membership", suitable: "Eligible small traders and industries" },
      { name: "Sargodha Chamber", purpose: "Sargodha chamber membership", cost: "Membership", suitable: "Eligible Sargodha businesses" },
    ],
  },
];

export const unverifiedCitations = [
  "BusinessBook.pk",
  "Paktive",
  "Branches.pk",
  "Jamals",
  "PakBiz",
  "PakTradeInfo",
  "ENIC Directory",
  "Sialkot Chamber of Small Traders & Small Industry",
] as const;
