import type { Service } from "@/types/portfolio";

export const SERVICES: Service[] = [
  {
    id: "fullstack-apps",
    number: "01",
    featured: true,
    title: "Full-Stack Application Development",
    summary:
      "Custom web applications engineered around your business workflows—from database schema and API architecture to responsive user interfaces, built in your preferred stack or our recommended architecture.",
    deliverables: [
      "Clean, modular frontend & backend codebase",
      "Relational or NoSQL database design & validation",
      "API documentation, testing & deployment handoff",
    ],
    technologies: ["React / Next.js", "Angular", ".NET / Node.js", "SQL / Postgres"],
    ctaLabel: "Discuss a full-stack build",
    contactProjectType: "Full-Stack Application",
  },
  {
    id: "website-dev",
    number: "02",
    title: "Website Development & UI/UX",
    summary:
      "Fast, mobile-first business websites, landing pages, and digital brand experiences designed for clarity, accessibility, and client conversion.",
    deliverables: [
      "Mobile-first responsive layouts across all devices",
      "SEO metadata, semantic HTML & performance tuning",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    ctaLabel: "Discuss a website",
    contactProjectType: "Website Development",
  },
  {
    id: "ecommerce-dev",
    number: "03",
    title: "E-Commerce Development",
    summary:
      "Structured online storefronts, product catalogs, checkout flows, and order management tailored to your operational needs.",
    deliverables: [
      "Responsive product catalog & cart workflows",
      "Payment gateway & order tracking integration",
    ],
    technologies: ["Custom Storefronts", "Payment APIs", "Admin Portals"],
    ctaLabel: "Discuss an e-commerce project",
    contactProjectType: "E-Commerce Platform",
  },
  {
    id: "backend-apis",
    number: "04",
    title: "Backend & API Engineering",
    summary:
      "Predictable, well-documented REST APIs and third-party integrations with explicit contracts, input validation, and Swagger/Postman verification.",
    deliverables: [
      "Versionable REST endpoints & clean error handling",
      "Swagger / OpenAPI docs & Postman test suites",
    ],
    technologies: ["ASP.NET Core", "Node.js", "REST APIs", "Swagger / Postman"],
    ctaLabel: "Discuss an API project",
    contactProjectType: "Backend & API Engineering",
  },
  {
    id: "database-cloud",
    number: "05",
    title: "Database & Cloud Deployment",
    summary:
      "Normalized schema design, query optimization, and reliable deployment pipelines across modern cloud and static hosting platforms.",
    deliverables: [
      "Normalized database schema & data integrity rules",
      "Cloud hosting setup & environment documentation",
    ],
    technologies: ["SQL Server", "Entity Framework", "Vercel / Render", "Git"],
    ctaLabel: "Discuss database & cloud",
    contactProjectType: "Database & Cloud Architecture",
  },
  {
    id: "maintenance-modernization",
    number: "06",
    title: "Maintenance & Modernization",
    summary:
      "Targeted debugging, UI/API upgrades, performance improvements, and feature additions for existing applications without unnecessary rewrites.",
    deliverables: [
      "Root-cause diagnosis & clean incremental fixes",
      "Responsive, accessibility & security hardening",
    ],
    technologies: ["Existing Codebases", ".NET / Angular / React", "QA & Audits"],
    ctaLabel: "Enhance an existing app",
    contactProjectType: "Maintenance & Modernization",
  },
];

export const TECH_SELECTION_STEPS = [
  {
    step: "01",
    title: "Understand Requirements",
    detail: "Start with business goals, timeline, and budget—not hype.",
  },
  {
    step: "02",
    title: "Respect Your Stack",
    detail: "Work within your preferred language, framework, or existing infra.",
  },
  {
    step: "03",
    title: "Recommend Best Fit",
    detail: "If undecided, we propose the right stack for long-term maintainability.",
  },
  {
    step: "04",
    title: "Build & Validate",
    detail: "Clean engineering with thorough API, UI, and responsive testing.",
  },
  {
    step: "05",
    title: "Deploy & Support",
    detail: "Smooth launch, clear documentation, and ongoing maintenance.",
  },
];
