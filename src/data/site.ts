import type { NavItem, SiteConfig } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const SITE_CONFIG: SiteConfig = {
  name: "Sumit Kumar",
  role: "Software Developer · .NET & Full-Stack",
  headline: "Building Digital Products with Thoughtful Engineering.",
  subheadline:
    "Full-stack software developer specializing in C#, .NET, ASP.NET Core, Angular, and SQL Server—helping clients turn business requirements into clean, dependable web applications and REST APIs.",
  location: "India",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sumitkumar.dev",
  availability: {
    show: false, // Set to true once availability for freelance/Upwork contracts is confirmed
    label: "Available for select freelance projects",
  },
  links: {
    upwork: {
      url:
        process.env.NEXT_PUBLIC_UPWORK_URL ||
        "https://www.upwork.com/freelancers/sumit-kumar-placeholder",
      isPlaceholder: !process.env.NEXT_PUBLIC_UPWORK_URL,
    },
    github: {
      url:
        process.env.NEXT_PUBLIC_GITHUB_URL ||
        "https://github.com/sumit-kumar-placeholder",
      isPlaceholder: !process.env.NEXT_PUBLIC_GITHUB_URL,
    },
    linkedin: {
      url:
        process.env.NEXT_PUBLIC_LINKEDIN_URL ||
        "https://www.linkedin.com/in/sumit-kumar-placeholder",
      isPlaceholder: !process.env.NEXT_PUBLIC_LINKEDIN_URL,
    },
    email: {
      address:
        process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
        "contact@sumitkumar-placeholder.example",
      isPlaceholder: !process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    },
  },
  portrait: {
    src: "/images/portrait-placeholder.svg",
    alt: "Sumit Kumar — Software Developer",
    isPlaceholder: true,
  },
};
