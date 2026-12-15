import { z } from "zod";

export const PROJECT_TYPES = [
  "Custom Full-Stack Web App",
  ".NET / ASP.NET Core Application",
  "REST API Development & Integration",
  "Database Design & SQL Server",
  "Angular / Frontend Development",
  "Bug Fixes & Maintenance",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Not specified",
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $3,500",
  "$3,500+",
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
  budgetRange: z.enum(BUDGET_RANGES).optional().default("Not specified"),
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
