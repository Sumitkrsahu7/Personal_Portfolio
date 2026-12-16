"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { readUtmParamsFromWindow } from "@/lib/utm";
import {
  BUDGET_RANGES,
  contactFormSchema,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validation";

interface SubmitStatus {
  type: "idle" | "success" | "error";
  message: string;
}

function isValidProjectType(
  value: string | null
): value is (typeof PROJECT_TYPES)[number] {
  return (
    value !== null &&
    (PROJECT_TYPES as readonly string[]).includes(value)
  );
}

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>({
    type: "idle",
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: PROJECT_TYPES[0],
      preferredTech: "",
      budgetRange: BUDGET_RANGES[0],
      timeline: TIMELINE_OPTIONS[0],
      message: "",
      website: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
    },
  });

  useEffect(() => {
    const utm = readUtmParamsFromWindow();
    setValue("utmSource", utm.utmSource);
    setValue("utmMedium", utm.utmMedium);
    setValue("utmCampaign", utm.utmCampaign);

    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (isValidProjectType(serviceParam)) {
      setValue("projectType", serviceParam);
    }

    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (isValidProjectType(detail)) {
        setValue("projectType", detail);
      }
    };

    window.addEventListener("select-service", onSelectService);
    return () => window.removeEventListener("select-service", onSelectService);
  }, [setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setStatus({ type: "idle", message: "" });

    if (values.website && values.website.trim().length > 0) {
      setStatus({
        type: "success",
        message: "Thank you. Your inquiry has been received.",
      });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: "error",
        message:
          "Online form submission is currently unavailable while our inquiry endpoint is being connected. Please check back shortly.",
      });
      return;
    }

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setStatus({
          type: "error",
          message:
            "Could not send your message. Please verify your details or reach out via Upwork.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          "Thank you for reaching out to Velanture. Your inquiry has been sent and we will respond shortly.",
      });
      reset({
        name: "",
        email: "",
        projectType: PROJECT_TYPES[0],
        preferredTech: "",
        budgetRange: BUDGET_RANGES[0],
        timeline: TIMELINE_OPTIONS[0],
        message: "",
        website: "",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please check your connection or reach out on Upwork.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-border-strong bg-bg-card p-5 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-text-primary"
          >
            Your Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
            className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
          {errors.name ? (
            <p role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-text-primary"
          >
            Email Address <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
            className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
          {errors.email ? (
            <p role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5">
        <div>
          <label
            htmlFor="contact-project-type"
            className="block text-sm font-medium text-text-primary"
          >
            Project Type
          </label>
          <select
            id="contact-project-type"
            {...register("projectType")}
            className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-preferred-tech"
            className="block text-sm font-medium text-text-primary"
          >
            Preferred Tech <span className="text-text-muted">(Optional)</span>
          </label>
          <input
            id="contact-preferred-tech"
            type="text"
            placeholder="e.g. React, .NET, Python, or Recommend for me"
            {...register("preferredTech")}
            className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5">
        <div>
          <label
            htmlFor="contact-budget"
            className="block text-sm font-medium text-text-primary"
          >
            Budget Range <span className="text-text-muted">(Optional)</span>
          </label>
          <select
            id="contact-budget"
            {...register("budgetRange")}
            className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-timeline"
            className="block text-sm font-medium text-text-primary"
          >
            Expected Timeline
          </label>
          <select
            id="contact-timeline"
            {...register("timeline")}
            className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 sm:mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-text-primary"
        >
          Project Idea &amp; Goals <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="No technical jargon required—describe what you want to build, who it serves, and any goals you have in mind..."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
          className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
        />
        {errors.message ? (
          <p role="alert" className="mt-1.5 text-xs text-red-500">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {status.type !== "idle" ? (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-5 flex items-start gap-2.5 border p-4 text-sm ${
            status.type === "success"
              ? "border-accent/40 bg-accent-soft text-text-primary"
              : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{status.message}</span>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-text-muted">
          No technical knowledge required—we help you choose the right stack.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
