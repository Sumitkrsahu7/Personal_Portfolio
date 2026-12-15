import type { PROJECT_TYPES } from "@/lib/validation";

export type ContactProjectType = (typeof PROJECT_TYPES)[number];

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  location: string;
  siteUrl: string;
  availability: {
    show: boolean;
    label: string;
  };
  links: {
    upwork: { url: string; isPlaceholder: boolean };
    github: { url: string; isPlaceholder: boolean };
    linkedin: { url: string; isPlaceholder: boolean };
    email: { address: string; isPlaceholder: boolean };
  };
  portrait: {
    src: string;
    alt: string;
    isPlaceholder: boolean;
  };
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  classification: "Personal Project" | "Academic / Capstone" | "Freelance";
  status: string;
  thumbnail: string;
  thumbnailAlt: string;
  techStack: string[];
  keyFunctionality: string[];
  contribution: string;
  problem: string;
  objective: string;
  proposedSolution: string;
  architectureDecisions: string[];
  architectureLayers: {
    layer: string;
    tech: string;
    detail: string;
  }[];
  securityConsiderations: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  verifiedOutcomes: string[];
  contactProjectType: ContactProjectType;
  links: {
    liveDemo: { url: string | null; label: string };
    repository: { url: string | null; label: string };
  };
}

export interface Service {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
  ctaLabel: string;
  contactProjectType: ContactProjectType;
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  type: "Employment" | "Internship" | "Education";
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface CredibilitySignal {
  title: string;
  category: string;
  description: string;
}
