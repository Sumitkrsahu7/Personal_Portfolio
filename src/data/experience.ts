import type { CredibilitySignal, ExperienceItem, ProcessStep } from "@/types/portfolio";

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "cognizant-se",
    type: "Employment",
    title: "Software Engineer",
    organization: "Cognizant",
    location: "India",
    period: "Current Full-Time Role",
    description:
      "Full-time Software Engineer at Cognizant (separate from Velanture freelance work), delivering enterprise software with clean architecture and collaborative engineering standards.",
    highlights: [
      "Developing and maintaining enterprise applications using C#, .NET, ASP.NET Core/MVC, Angular, and SQL Server.",
      "Collaborating across engineering workflows, code reviews, API verification, and relational data modeling.",
    ],
  },
  {
    id: "cognizant-intern",
    type: "Internship",
    title: ".NET Full-Stack Development Intern",
    organization: "Cognizant",
    location: "India",
    period: "Internship",
    description:
      "Completed a structured .NET Full-Stack Development internship focused on end-to-end web engineering across backend services, databases, and frontend interfaces.",
    highlights: [
      "Built full-stack modules using C#, ASP.NET Core/MVC, Entity Framework Core, Angular, and SQL Server.",
      "Designed and tested RESTful APIs using Swagger and Postman.",
    ],
  },
  {
    id: "mgr-btech",
    type: "Education",
    title: "B.Tech in Computer Science and Engineering",
    organization: "Dr. M.G.R. Educational and Research Institute",
    location: "Chennai, India",
    period: "Graduated May 2025",
    description:
      "Completed undergraduate engineering degree in Computer Science and Engineering with a focus on software development, data structures, databases, and web technologies.",
    highlights: [
      "Built academic and personal full-stack projects including NOVA PETZLIFE and the Velanture studio platform.",
      "Developed strong grounding in object-oriented programming, relational databases, and system design.",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your business problem, target users, and any existing technology preferences before writing code.",
    deliverable: "Clear scope & shared goals",
  },
  {
    number: "02",
    title: "Stack & Plan",
    description:
      "Adopt your preferred stack or recommend the right tools based on budget, scalability, and maintainability.",
    deliverable: "Architecture & milestones",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Design mobile-first interfaces and clean API/database contracts built for clarity across every screen.",
    deliverable: "Responsive UI & contracts",
  },
  {
    number: "04",
    title: "Engineering",
    description:
      "Build modular, readable, well-structured code across frontend, backend services, and database layers.",
    deliverable: "Clean, versioned codebase",
  },
  {
    number: "05",
    title: "Validation",
    description:
      "Test API contracts, edge cases, accessibility, and mobile/desktop responsiveness before launch.",
    deliverable: "Verified endpoints & UI",
  },
  {
    number: "06",
    title: "Deployment",
    description:
      "Ship cleanly to production with setup documentation and ongoing support options.",
    deliverable: "Live build & handoff docs",
  },
];

export const CREDIBILITY_SIGNALS: CredibilitySignal[] = [
  {
    category: "Stack-Agnostic",
    title: "Built Around Your Requirements",
    description:
      "We adapt to your preferred language, framework, and database—or recommend the cleanest fit when you want technical guidance.",
  },
  {
    category: "Enterprise Discipline",
    title: "Structured Engineering Standards",
    description:
      "Informed by real enterprise software delivery—clean separation of concerns, Swagger/Postman verified APIs, and documented handoffs.",
  },
  {
    category: "Transparent Team",
    title: "Direct Collaboration, No Fluff",
    description:
      "Clear milestones, realistic timelines, and honest communication from initial discovery through post-launch support.",
  },
];
