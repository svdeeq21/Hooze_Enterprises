import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Download, Mail, Phone, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/site/primitives";
import { track } from "@/lib/analytics";
import { guideRequestSchema } from "@/lib/guide-request-schema";
import { siteConfig } from "@/lib/site-config";

// Set VITE_FORMSPREE_ENDPOINT in Lovable Secrets to capture leads.
// The download works immediately regardless of whether this is configured.
const FORMSPREE_ENDPOINT = import.meta.env["VITE_FORMSPREE_ENDPOINT"] as string | undefined;

type Status = "idle" | "success" | "error";
type FieldErrors = Partial<Record<"fullName" | "phone" | "email", string>>;

export function GuideForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [consent, setConsent] = useState(false);
  const successHeading = useRef<HTMLHeadingElement>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = guideRequestSchema.safeParse({
      fullName: form.get("fullName"),
      phone: form.get("phone"),
      email: form.get("email"),
      marketingConsent: consent,
      website: form.get("website") ?? "",
    });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "fullName" || key === "phone" || key === "email") && !next[key])
          next[key] = issue.message;
      }
      setErrors(next);
      setStatus("error");
      return;
    }

    // Honeypot filled → pretend success, capture nothing.
    if (parsed.data.website) {
      setStatus("success");
      return;
    }

    setErrors({});
    setStatus("success"); // ← download appears immediately, no server wait
    requestAnimationFrame(() => successHeading.current?.focus());
    track("guide_download_requested", { marketing_consent: consent });

    // Fire-and-forget lead capture via Formspree — never blocks the download.
    if (FORMSPREE_ENDPOINT) {
      fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: parsed.data.fullName,
          phone: parsed.data.phone,
          email: parsed.data.email ?? "",
          "Marketing consent": parsed.data.marketingConsent ? "yes" : "no",
          _subject: `New guide download — ${parsed.data.fullName}`,
        }),
      }).catch(() => {
        // Lead capture failure is silent — visitor already has their download.
      });
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[320px] flex-col items-start justify-center">
        <span className="flex size-12 items-center justify-center border border-amber/50 text-amber">
          <Check aria-hidden="true" className="size-6" />
        </span>
        <h3
          ref={successHeading}
          tabIndex={-1}
          className="mt-6 font-display text-2xl font-semibold outline-none"
        >
          Your guide is ready.
        </h3>
        <p className="mt-3 max-w-[420px] text-sm leading-6 text-muted-foreground">
          Click below to download {siteConfig.guide.title}. It opens straight away — no inbox
          required.
        </p>
        <Button asChild className="mt-7 h-12 rounded-sm px-5">
          <a
            href={siteConfig.guide.file}
            download={siteConfig.guide.downloadName}
            onClick={() => track("guide_pdf_downloaded")}
          >
            <Download aria-hidden="true" />
            Download your free guide
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
        GET YOUR FREE COPY
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold">Unlock the guide instantly.</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Enter your name and phone number and the download appears right here. Email is optional.
      </p>
      <div className="mt-6 grid gap-4">
        <Field id="guide-name" label="Your name" error={errors.fullName}>
          {(aria) => (
            <div className="relative">
              <UserRound
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                {...aria}
                name="fullName"
                autoComplete="name"
                maxLength={120}
                required
                placeholder="Full name"
                className="h-11 rounded-sm pl-10 text-sm"
              />
            </div>
          )}
        </Field>
        <Field id="guide-phone" label="Phone number" error={errors.phone}>
          {(aria) => (
            <div className="relative">
              <Phone
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                {...aria}
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                required
                placeholder="+234 800 000 0000"
                className="h-11 rounded-sm pl-10 text-sm"
              />
            </div>
          )}
        </Field>
        <Field id="guide-email" label="Email address (optional)" error={errors.email}>
          {(aria) => (
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                {...aria}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={255}
                placeholder="you@company.com"
                className="h-11 rounded-sm pl-10 text-sm"
              />
            </div>
          )}
        </Field>
        {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="guide-website">Leave this field empty</label>
          <input id="guide-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-muted-foreground">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-[var(--amber)]"
          />
          <span>
            Also send me occasional, practical tips from Hooze. Optional, and not needed to get the
            guide.
          </span>
        </label>
      </div>
      {status === "error" && Object.keys(errors).length === 0 && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          Please check the fields above.
        </p>
      )}
      <Button type="submit" className="mt-6 h-12 w-full rounded-sm text-sm">
        Get the free guide <ArrowRight aria-hidden="true" />
      </Button>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        We use your details to send you the guide and keep a record of who requested it. See our{" "}
        <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
