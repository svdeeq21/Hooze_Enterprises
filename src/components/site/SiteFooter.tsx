import { Link } from "@tanstack/react-router";
import { Eyebrow } from "@/components/site/primitives";
import { mailtoUrl, serviceLocations, siteConfig, whatsappUrl } from "@/lib/site-config";

const linkClass = "w-fit text-xs text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-16">
        <div className="grid grid-cols-12 gap-x-0 gap-y-10 md:gap-x-10 py-12 md:py-16">
          <div className="col-span-12 md:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3"
              aria-label="Hooze Enterprises home"
            >
              <span className="font-display text-2xl font-black">
                HOOZE<span className="text-amber">.</span>
              </span>
              <span className="border-l border-border pl-3 font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-muted-foreground">
                ENTERPRISES
                <br />
                {siteConfig.tagline.toUpperCase()}
              </span>
            </Link>
            <p className="mt-5 max-w-[300px] text-xs leading-5 text-muted-foreground">
              Nigeria's digital engineering studio. Websites, apps, automation and AI — built for
              businesses that demand the best.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              Lagos · Abuja · Port Harcourt · Remote
            </p>
          </div>

          <nav aria-label="Services navigation" className="col-span-6 md:col-span-2 md:col-start-6">
            <Eyebrow>SERVICES</Eyebrow>
            <div className="mt-4 flex flex-col gap-3">
              <Link to="/services" hash="website-development" className={linkClass}>
                Website Design
              </Link>
              <Link to="/services" hash="app-development" className={linkClass}>
                App Development
              </Link>
              <Link to="/services" hash="automation" className={linkClass}>
                Automation
              </Link>
              <Link to="/services" hash="ai-solutions" className={linkClass}>
                AI Solutions
              </Link>
              <Link to="/services" hash="ecommerce" className={linkClass}>
                E-commerce
              </Link>
              <Link to="/services" className={linkClass}>
                All services →
              </Link>
            </div>
          </nav>

          <nav aria-label="Company navigation" className="col-span-6 md:col-span-2">
            <Eyebrow>COMPANY</Eyebrow>
            <div className="mt-4 flex flex-col gap-3">
              <Link to="/about" className={linkClass}>
                About
              </Link>
              <Link to="/work/praise-dynasty-whatsapp-sales-system" className={linkClass}>
                Our work
              </Link>
              <Link to="/start-a-project" className={linkClass}>
                Start a project
              </Link>
              <a
                href={siteConfig.productUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Hooze AI ↗
              </a>
            </div>
          </nav>

          <div className="col-span-12 md:col-span-2">
            <Eyebrow>CONNECT</Eyebrow>
            <div className="mt-4 flex flex-col gap-3">
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className={linkClass}>
                WhatsApp Hooze
              </a>
              <a href={mailtoUrl()} className={`${linkClass} break-all`}>
                {siteConfig.contact.email}
              </a>
              <Link to="/privacy" className={linkClass}>
                Privacy policy
              </Link>
            </div>
          </div>
        </div>

        {/* Location SEO strip */}
        <div className="border-t border-border py-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground/60">
            Serving:{" "}
            {serviceLocations.states.join(" · ")} · and all Nigerian states
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Hooze Enterprises Nigeria</span>
          <span>{siteConfig.tagline.toUpperCase()}</span>
        </div>
      </div>
    </footer>
  );
}
