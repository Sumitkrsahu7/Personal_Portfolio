import type { NavItem, SiteConfig } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const SITE_CONFIG: SiteConfig = {
  name: "Velanture",
  role: "Sumit Kumar & Team · Digital Development Studio",
  headline: "Your Vision. Our Engineering.",
  subheadline:
    "Velanture is an independent, customer-focused digital development studio that designs and builds digital experiences, websites, applications and software solutions.",
  location: "India",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sumitkumar.dev",
  availability: {
    show: false,
    label: "Accepting select client projects",
  },
  links: {
    upwork: {
      url: process.env.NEXT_PUBLIC_UPWORK_URL || null,
    },
    github: {
      url: process.env.NEXT_PUBLIC_GITHUB_URL || null,
    },
    linkedin: {
      url: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
    },
    email: {
      address: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
    },
  },
  portrait: {
    src: "/images/sumit-kumar-portrait.jpeg",
    alt: "Sumit Kumar — Software Engineer & Velanture Lead",
    isPlaceholder: false,
  },
};
