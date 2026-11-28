export const site = {
  name: "Muhammad Yousuf",
  displayName: "Muhammad Taha",
  role: "Software Engineer, React Native & AI App Developer",
  shortRole: "React Native & AI App Developer",
  location: "Hyderabad, Pakistan",
  address: "Flat #11, Amna Plaza, Advani Line, Shahi Bazar, Hyderabad, Pakistan",
  dob: "February 25, 2002",
  workingModel: "Remote collaboration, worldwide",
  experience: "4 years",
  copyrightYear: 2026,
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://muhammad-taha.example",
  email: "tahayousuf26@gmail.com",
  emailAlt: "tahayosuf26@gmail.com",
  whatsapp: "+923033124935",
  phone: "+923462479630",
  phoneDisplay: "0346 2479630",
  github: "https://github.com/taha775",
  linkedin: "https://www.linkedin.com/in/mohammad-taha-1b2b49243/",
  facebook: "https://www.facebook.com/profile.php?id=61574310981018",
  fiverr: "https://www.fiverr.com/tahayousuf772?public_mode=true",
  upwork: "https://www.upwork.com/freelancers/~0187d569de7a2569bd?viewMode=1",
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() || "",
  positioning:
    "I build fast, reliable mobile apps and AI-powered products — from the first screen to the backend and the App Store listing.",
} as const;

export function isRealUrl(value: string) {
  return !value.includes("[FILL IN") && /^https?:\/\//i.test(value);
}

export function emailHref() {
  return site.email.includes("[FILL IN") ? null : `mailto:${site.email}`;
}

export function whatsappHref(message = "Hello Taha, I would like to discuss a project.") {
  if (site.whatsapp.includes("[FILL IN")) return null;
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
