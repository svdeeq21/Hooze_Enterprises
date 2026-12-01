import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Cable,
  Globe,
  Layers3,
  MessageCircle,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site/PageShell";
import { ArrowLink, Eyebrow } from "@/components/site/primitives";
import { track } from "@/lib/analytics";
import { breadcrumbSchema, seo } from "@/lib/seo";
import { mailtoUrl, serviceLocations, siteConfig, whatsappUrl } from "@/lib/site-config";

const servicesDetailed = [
  {
    id: "website-development",
    icon: Globe,
    title: "Website Design & Development",
    tagline: "Your brand's most powerful asset — engineered to rank and convert.",
    description:
      "Every business needs a website that actually works. We build responsive, fast-loading websites that rank on Google, load instantly and turn visitors into customers. No templates, no shortcuts — engineered from scratch around your brand and your audience.",
    deliverables: [
      "Corporate & business websites",
      "Landing pages optimised for conversion",
      "Portfolio & professional sites",
      "Service pages & multi-location sites",
      "Website redesign & performance upgrades",
    ],
    goodFor:
      "Any business that needs to be found online — from solo professionals to established companies across Lagos, Abuja, Port Harcourt and Nigeria.",
    topic: "website",
  },
  {
    id: "app-development",
    icon: Smartphone,
    title: "Mobile & Web App Development",
    tagline: "Custom applications built for the work your business actually does.",
    description:
      "When no existing app does what you need, we build it. From customer-facing mobile apps to internal web tools, MVPs and full SaaS platforms — engineered for reliability, designed for real use, and built to scale.",
    deliverables: [
      "Web applications (React, Node.js)",
      "Mobile apps (iOS & Android)",
      "MVPs for startups and new ventures",
      "Internal tools & dashboards",
      "SaaS platform development",
    ],
    goodFor: "Founders, product teams and businesses with a workflow that no existing software covers.",
    topic: "app-development",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    tagline: "Online stores built to sell — from day one.",
    description:
      "We build full-featured online stores integrated with Nigerian and international payment gateways, inventory management, order tracking and customer workflows. Whether you're selling physical products, digital goods or services — we build a store that works.",
    deliverables: [
      "Full e-commerce store development",
      "Paystack, Flutterwave & Stripe integration",
      "Inventory & order management",
      "Mobile-optimised storefront",
      "WhatsApp & social commerce integration",
    ],
    goodFor: "Retailers, brands and businesses selling online in Nigeria and internationally.",
    topic: "ecommerce",
  },
  {
    id: "automation",
    icon: Workflow,
    title: "Business Process Automation",
    tagline: "Reclaim the hours your team spends on work a machine should do.",
    description:
      "We identify the repetitive work slowing your team down and build systems that handle it automatically — enquiry responses, lead routing, notifications, follow-ups, data entry and reporting. Your team focuses on the work that matters.",
    deliverables: [
      "Enquiry & lead handling automation",
      "CRM & pipeline automation",
      "Notification & alert systems",
      "Data sync between business tools",
      "Reporting & analytics automation",
    ],
    goodFor:
      "Businesses whose work moves between chats, spreadsheets and inboxes — and whose team spends time on steps that could be automated.",
    topic: "automation",
  },
  {
    id: "ai-solutions",
    icon: Sparkles,
    title: "AI-Powered Solutions",
    tagline: "Practical AI — deployed where it actually earns its place.",
    description:
      "We build AI applications that do real work: answering customer questions from your own knowledge base, qualifying leads, sorting support tickets and assisting your team. No hype, no demos — only systems that run in production.",
    deliverables: [
      "AI chatbots & virtual assistants",
      "Knowledge base & FAQ systems",
      "Lead qualification & scoring",
      "Document analysis & extraction",
      "AI-assisted workflows & decision support",
    ],
    goodFor:
      "Teams with a repeated, language-heavy task — customer support, sales qualification, internal knowledge retrieval.",
    topic: "ai-application",
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    title: "WhatsApp Business Integration",
    tagline: "Turn your WhatsApp into a structured, scalable sales channel.",
    description:
      "Hooze AI and custom WhatsApp integrations that give businesses a structured sales process on the platform their customers already use. Lead qualification, conversation memory, property or product retrieval, follow-up and human handoff — all in WhatsApp.",
    deliverables: [
      "WhatsApp Business API integration",
      "Hooze AI conversational sales system",
      "Custom chatbot flows",
      "Lead capture & CRM sync",
      "Human handoff & escalation",
    ],
    goodFor:
      "WhatsApp-first businesses across Nigeria — real estate, hospitality, schools, retail, professional services.",
    topic: "whatsapp",
  },
  {
    id: "custom-software",
    icon: Layers3,
    title: "Custom Software Development",
    tagline: "When off-the-shelf tools fall short, we build what fits.",
    description:
      "CRMs, ERPs, internal tools, booking systems and bespoke platforms built around how your company actually operates — not how a generic SaaS wants you to work. Full-stack engineering, production deployment, ongoing support.",
    deliverables: [
      "CRM & customer management systems",
      "Internal operations dashboards",
      "Booking & scheduling platforms",
      "Reporting & analytics tools",
      "API development & third-party integrations",
    ],
    goodFor: "Operations-heavy businesses whose processes don't fit neatly into standard software.",
    topic: "custom-software",
  },
  {
    id: "workflow",
    icon: Cable,
    title: "Workflow Automation",
    tagline: "Connect your tech stack. Keep data and tasks moving automatically.",
    description:
      "Multi-step workflow automation using Zapier, Make, n8n and custom integrations — connecting your existing tools so data, notifications and tasks move without manual intervention. From simple two-app connections to complex multi-stage pipelines.",
    deliverables: [
      "Zapier & Make workflow builds",
      "n8n self-hosted automation",
      "CRM ↔ email ↔ WhatsApp sync",
      "Lead capture to CRM automation",
      "Custom webhook & API integrations",
    ],
    goodFor:
      "Teams already using digital tools who want them connected and working together without code.",
    topic: "workflow",
  },
];

const faqs = [
  {
    q: "Do you work with businesses outside Nigeria?",
    a: "Yes. While most of our clients are in Nigeria — across Lagos, Abuja, Port Harcourt, Kano and other states — we work remotely with clients globally. Our engineering is fully remote-capable.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused landing page or automation can be done in one to two weeks. A custom app or full platform typically takes four to twelve weeks. We'll give you a realistic timeline after the discovery conversation.",
  },
  {
    q: "Do I need a technical background to work with you?",
    a: "Not at all. We work with business owners, founders and operations teams who know their business well but don't need to understand the technology. We translate the problem into the right solution.",
  },
  {
    q: "What industries do you serve?",
    a: "Real estate, education, hospitality, retail, professional services, financial services, logistics and more. If your business has an operational problem, we're likely the right fit.",
  },
  {
    q: "Can you help if I already have a website or system that needs improvement?",
    a: "Yes. Redesigns, performance upgrades, automation layered onto existing tools and AI integrations into your current stack — all part of what we do.",
  },
];

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => {
    const locationStr = serviceLocations.primary.join(", ");
    const statesStr = serviceLocations.states.slice(0, 6).join(", ");
    const base = seo({
      title: `Digital Services | Website Design, App Development & Automation — Hooze Enterprises Nigeria`,
      description: `Website design, app development, business automation, AI solutions and e-commerce — Hooze Enterprises delivers every digital service businesses in ${locationStr}, ${statesStr} and across Nigeria need to grow.`,
      path: "/services",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Hooze Enterprises Digital Services",
            description: `Digital services for businesses in Nigeria — ${serviceLocations.states.join(", ")}`,
            itemListElement: servicesDetailed.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.title,
                description: s.description,
                provider: {
                  "@type": "Organization",
                  name: siteConfig.name,
                  url: siteConfig.url,
                },
                areaServed: serviceLocations.states.map((state) => ({
                  "@type": "State",
                  name: state,
                  containedIn: { "@type": "Country", name: "Nigeria" },
                })),
              },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        },
      ],
    };
  },
});

function ServicesPage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="border-b border-border py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">
          <div className="grid grid-cols-12 gap-x-0 gap-y-10 md:gap-x-8">
            <div className="col-span-12 md:col-span-8">
              <Eyebrow>DIGITAL SERVICES · NIGERIA</Eyebrow>
              <h1 className="mt-6 max-w-[800px] font-display text-4xl font-black leading-[1.04] md:text-6xl xl:text-7xl">
                Every digital solution your business needs.{" "}
                <span className="text-amber">One studio.</span>
              </h1>
              <p className="mt-8 max-w-[640px] text-base leading-7 text-foreground/80 md:text-lg md:leading-8">
                Website design, app development, automation, AI, e-commerce and custom software —
                Hooze Enterprises engineers the right solution for businesses across Lagos, Abuja,
                Port Harcourt, Kano and every Nigerian state.
              </p>
            </div>
            <div className="col-span-12 self-end md:col-span-3 md:col-start-10">
              <p className="text-sm leading-6 text-muted-foreground">
                Serving businesses across all Nigerian states and internationally, remote-first.
              </p>
              <div className="mt-5">
                <Button asChild className="h-11 rounded-sm px-5">
                  <Link
                    to="/start-a-project"
                    onClick={() => track("cta_custom_project", { location: "services-hero" })}
                  >
                    Start a project <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          {/* Location tags */}
          <div className="mt-10 flex flex-wrap gap-2">
            {serviceLocations.states.map((state) => (
              <span
                key={state}
                className="border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
              >
                {state}
              </span>
            ))}
            <span className="border border-amber/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
              + Remote Global
            </span>
          </div>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section id="all-services" className="scroll-mt-20 py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">
          <div className="mb-12">
            <Eyebrow>WHAT WE BUILD</Eyebrow>
            <h2 className="mt-5 max-w-[600px] font-display text-3xl font-semibold md:text-5xl">
              Eight services. One engineering standard.
            </h2>
          </div>
          <div className="space-y-0">
            {servicesDetailed.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24 grid grid-cols-12 gap-x-0 gap-y-6 border-t border-border py-10 md:gap-x-8 md:py-14"
                >
                  <div className="col-span-12 md:col-span-1">
                    <span className="font-mono text-xs text-amber">0{index + 1}</span>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden="true" className="size-5 text-amber" />
                      <h3 className="font-display text-xl font-semibold md:text-2xl">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm font-medium text-foreground/80">{service.tagline}</p>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
                    <ul className="mt-5 space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-2 text-sm text-foreground/80"
                        >
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-amber" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-12 flex flex-col justify-between gap-6 md:col-span-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        Good for
                      </p>
                      <p className="mt-2 text-sm leading-6 text-foreground/80">{service.goodFor}</p>
                    </div>
                    <Link
                      to="/start-a-project"
                      search={{ topic: service.topic }}
                      onClick={() =>
                        track("cta_custom_project", {
                          location: "services-page",
                          topic: service.topic,
                        })
                      }
                      className="inline-flex items-center gap-2 text-sm font-medium text-amber transition-colors hover:text-amber/80"
                    >
                      Discuss this project{" "}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
            <div className="border-t border-border" />
          </div>
        </div>
      </section>

      {/* LOCATION COVERAGE */}
      <section className="border-y border-border bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">
          <div className="grid grid-cols-12 gap-x-0 gap-y-8 md:gap-x-8">
            <div className="col-span-12 md:col-span-5">
              <Eyebrow>WHERE WE WORK</Eyebrow>
              <h2 className="mt-6 max-w-[480px] font-display text-3xl font-semibold md:text-5xl">
                Nigeria's digital engineering studio. Available everywhere.
              </h2>
              <p className="mt-6 max-w-[440px] text-sm leading-6 text-muted-foreground">
                Based in Nigeria, remote-first by design. We serve businesses across every Nigerian
                state and work internationally. Distance has never slowed us down.
              </p>
            </div>
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <div className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3">
                {serviceLocations.states.map((state) => (
                  <div
                    key={state}
                    className="bg-background px-4 py-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground"
                  >
                    {state}
                  </div>
                ))}
                <div className="bg-background px-4 py-4 font-mono text-[11px] uppercase tracking-[0.1em] text-amber">
                  + All other states
                </div>
                <div className="bg-background px-4 py-4 font-mono text-[11px] uppercase tracking-[0.1em] text-amber">
                  International ↗
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">
          <div className="grid grid-cols-12 gap-x-0 gap-y-10 md:gap-x-8">
            <div className="col-span-12 md:col-span-4">
              <Eyebrow>QUESTIONS</Eyebrow>
              <h2 className="mt-5 max-w-[380px] font-display text-3xl font-semibold md:text-4xl">
                What people usually ask before starting.
              </h2>
            </div>
            <div className="col-span-12 md:col-span-7 md:col-start-6">
              {faqs.map((faq, index) => (
                <div key={faq.q} className="border-t border-border py-6 md:py-7">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 shrink-0 font-mono text-[11px] text-amber">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{faq.q}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="border-t border-border" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">
          <div className="grid grid-cols-12 gap-x-0 gap-y-8 md:gap-x-8">
            <div className="col-span-12 md:col-span-7">
              <Eyebrow>READY TO BUILD?</Eyebrow>
              <h2 className="mt-6 max-w-[640px] font-display text-4xl font-semibold leading-[1.04] md:text-6xl">
                Tell us what you need. We'll tell you exactly how to build it.
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="h-12 rounded-sm px-6 text-sm">
                  <Link
                    to="/start-a-project"
                    onClick={() => track("cta_custom_project", { location: "services-cta" })}
                  >
                    Start a project <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 rounded-sm px-6 text-sm">
                  <a
                    href={whatsappUrl("Hello Hooze, I'd like to discuss a project.")}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track("contact_whatsapp", { location: "services-cta" })}
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    WhatsApp us
                  </a>
                </Button>
              </div>
            </div>
            <div className="col-span-12 self-end md:col-span-4 md:col-start-9">
              <div className="border border-border bg-surface p-6">
                <Eyebrow>CONTACT</Eyebrow>
                <div className="mt-4 space-y-3">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <MessageCircle aria-hidden="true" className="size-4 text-amber" />
                    WhatsApp Hooze
                  </a>
                  <a
                    href={mailtoUrl("Project enquiry")}
                    className="flex items-center gap-2 break-all text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="shrink-0 font-mono text-[10px] text-amber">@</span>
                    {siteConfig.contact.email}
                  </a>
                </div>
                <div className="mt-5 border-t border-border pt-4">
                  <ArrowLink to="/about">About the team</ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
