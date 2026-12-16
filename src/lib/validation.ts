import { z } from "zod";

export const PROJECT_TYPES = [
  "Website Development",
  "Full-Stack Application",
  "E-Commerce Platform",
  "Backend & API Engineering",
  "Database & Cloud Architecture",
  "UI/UX & Frontend System",
  "Maintenance & Modernization",
  "Other / Not Sure Yet",
] as const;

export const BUDGET_RANGES = [
  "Not specified",
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $3,500",
  "$3,500+",
] as const;

export const TIMELINE_OPTIONS = [
  "Flexible",
  "Under 1 month",
  "1 – 3 months",
  "3+ months",
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  projectType: z.enum(PROJECT_TYPES),
  preferredTech: z
    .string()
    .trim()
    .max(120, "Preferred technology must be 120 characters or fewer.")
    .optional()
    .default(""),
  budgetRange: z.enum(BUDGET_RANGES).optional().default("Not specified"),
  timeline: z.enum(TIMELINE_OPTIONS).optional().default("Flexible"),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project.")
    .max(2500, "Message must be 2,500 characters or fewer."),
  website: z.string().max(200).optional().default(""),
  utmSource: z.string().max(100).optional().default(""),
  utmMedium: z.string().max(100).optional().default(""),
  utmCampaign: z.string().max(100).optional().default(""),
});

export type ContactFormValues = z.input<typeof contactFormSchema>;
export type ContactApiPayload = z.output<typeof contactFormSchema>;
