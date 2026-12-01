import { createServerFn } from "@tanstack/react-start";
import { guideRequestSchema } from "@/lib/guide-request-schema";
import { createRateLimiter } from "@/lib/rate-limit";

// 5 requests per IP per 10 minutes (best effort; see rate-limit.ts).
const allow = createRateLimiter(5, 10 * 60_000);

export const submitGuideRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => guideRequestSchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot filled: pretend success so bots learn nothing, store nothing.
    if (data.website) return { success: true };

    const { getRequestIP } = await import("@tanstack/react-start/server");
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    if (!allow(`guide:${ip}`)) {
      throw new Error("Too many requests. Please wait a few minutes and try again.");
    }

    const { insertGuideRequest, recentDuplicate, notifyOwner } = await import("@/lib/leads.server");
    try {
      // Duplicate check by email when available.
      if (data.email && await recentDuplicate("guide_download_requests", data.email, 24 * 60)) {
        return { success: true };
      }
      await insertGuideRequest({
        full_name: data.fullName,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        email: (data.email ?? null) as any,
        phone: data.phone ?? null,
        marketing_consent: data.marketingConsent,
      });
    } catch (error) {
      // Log but do not block — the visitor still gets their download.
      console.error("Unable to save a guide request.", error);
    }

    await notifyOwner("New guide download", [
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      ...(data.email ? [`Email: ${data.email}`] : []),
      `Marketing consent: ${data.marketingConsent ? "yes" : "no"}`,
    ]);
    return { success: true };
  });
