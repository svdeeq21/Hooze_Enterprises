import { z } from "zod";

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const guideRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(30, "Please enter a valid phone number.")
    .regex(/^[+\d().\s-]+$/, "Please enter a valid phone number."),
  email: z.preprocess(
    emptyToUndefined,
    z.string().trim().email("Please enter a valid email address.").max(255).optional(),
  ),
  /** Separate, optional consent for marketing. Never required to get the guide. */
  marketingConsent: z.boolean().default(false),
  /** Honeypot: real visitors never see or fill this. */
  website: z.string().max(200).optional(),
});

export type GuideRequest = z.infer<typeof guideRequestSchema>;
