/**
 * Single source of truth for contact details, URLs and verified business facts.
 * Change values HERE, not inside components.
 *
 * Items marked CONFIRM need a decision from the business owner before launch.
 */

const envSiteUrl = import.meta.env["VITE_SITE_URL"] as string | undefined;

export const siteConfig = {
  name: "Hooze Enterprises",
  tagline: "Builders of the 1%",
  description:
    "Nigeria's premier digital engineering studio — websites, apps, automation and AI systems built for businesses that demand the best.",
  // CONFIRM: final production domain. Override with VITE_SITE_URL in .env / hosting settings.
  url: (envSiteUrl ?? "https://www.hoozeenterprises.com").replace(/\/+$/, ""),
  productUrl: "https://ai.hoozeenterprises.com",
  contact: {
    // CONFIRM: replace with the verified company-domain address (and keep
    // tools/build-guide-pdf.py in sync), then re-run that script.
    email: "hoozeenterprises@gmail.com",
    // CONFIRM: send a test message to this number before launch.
    whatsappNumber: "2349150754870",
  },
  guide: {
    title: "The Business Automation Starter Kit",
    file: "/downloads/Hooze-Business-Automation-Starter-Kit.pdf",
    downloadName: "Hooze-Business-Automation-Starter-Kit.pdf",
    pages: 4,
  },
  caseStudy: {
    slug: "praise-dynasty-whatsapp-sales-system",
    client: "Praise Dynasty Realty",
    // CONFIRM: location and year of deployment (previous site said 2025; project records say 2026).
    place: "Abuja, Nigeria",
    year: "2026",
    // CONFIRM: measurement period and definition of each figure before publishing more detail.
    leads: "220",
    messages: "7,293",
  },
  // CONFIRM: update these stats before launch with real figures.
  stats: {
    projectsDelivered: "50+",
    yearsOperating: "3+",
    industriesServed: "5+",
    satisfactionRate: "100%",
  },
} as const;

/** Nigerian states and cities we actively serve — used in SEO content and structured data. */
export const serviceLocations = {
  primary: ["Lagos", "Abuja", "Port Harcourt"],
  states: [
    "Lagos",
    "Abuja FCT",
    "Rivers",
    "Kano",
    "Oyo",
    "Enugu",
    "Kaduna",
    "Anambra",
    "Delta",
    "Ogun",
    "Imo",
    "Cross River",
  ],
  country: "Nigeria",
  remoteGlobal: true,
} as const;

/** All services offered — used for SEO structured data. */
export const siteServices = [
  {
    id: "website-development",
    name: "Website Design & Development",
    short: "Custom websites that convert",
    description:
      "Responsive, fast-loading websites built for conversion. Corporate sites, landing pages, portfolios and business websites engineered to rank on search and represent your brand at its best.",
  },
  {
    id: "app-development",
    name: "Mobile & Web App Development",
    short: "Apps built for real use",
    description:
      "Custom web applications, mobile apps and MVPs built from the ground up. We handle product design, engineering, and deployment so you get a product that works.",
  },
  {
    id: "ecommerce",
    name: "E-commerce Solutions",
    short: "Online stores that sell",
    description:
      "Full-featured online stores with payment integration, inventory management and customer workflows — built for Nigerian and international markets.",
  },
  {
    id: "automation",
    name: "Business Process Automation",
    short: "Automate the repetitive",
    description:
      "Connect your tools, automate your workflows and eliminate the manual work that slows your team down. From enquiry handling to reporting — built around how your business actually operates.",
  },
  {
    id: "ai-solutions",
    name: "AI-Powered Solutions",
    short: "Practical AI for real problems",
    description:
      "AI applications that do useful work: answering questions from your own data, qualifying leads, sorting requests and assisting your team — deployed where AI genuinely helps.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business Integration",
    short: "Turn chats into customers",
    description:
      "Hooze AI and custom WhatsApp integrations that turn your business conversations into an organised, visible sales process with lead qualification and human handoff.",
  },
  {
    id: "custom-software",
    name: "Custom Software Development",
    short: "Built around your operations",
    description:
      "CRMs, ERPs, internal tools and bespoke systems built around your specific operations — when off-the-shelf tools fall short.",
  },
  {
    id: "workflow",
    name: "Workflow Automation",
    short: "Connect your tech stack",
    description:
      "Multi-step workflow automation connecting your existing tools — Zapier, Make, n8n and custom integrations — to keep data, notifications and tasks moving without manual effort.",
  },
] as const;

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${siteConfig.contact.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const mailtoUrl = (subject?: string) =>
  `mailto:${siteConfig.contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const absoluteUrl = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

export const caseStudyPath = `/work/${siteConfig.caseStudy.slug}` as const;

/** Every public page. Used by the sitemap and by the link-integrity test. */
export const publicPaths = [
  "/",
  "/services",
  "/about",
  "/start-a-project",
  caseStudyPath,
  "/privacy",
] as const;
