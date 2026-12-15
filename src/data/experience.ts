import type { CredibilitySignal, ExperienceItem, ProcessStep } from "@/types/portfolio";

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "software-developer-dec-2026",
    type: "Employment",
    title: "Software Developer",
    organization: "Organization Placeholder (Update in src/data/experience.ts)",
    location: "India",
    period: "December 2026 – Present",
    description:
      "Started a Software Developer position in December 2026, focusing on full-stack application development, clean backend architecture, and dependable software delivery.",
    highlights: [
      "Developing and maintaining web applications and RESTful services using C#, .NET, ASP.NET Core, Angular, and SQL Server.",
      "Applying structured API design, validation, and testing practices with Swagger and Postman.",
    ],
  },
  {
    id: "cognizant-pat",
    type: "Employment",
    title: "Programmer Analyst Trainee (.NET Development)",
    organization: "Cognizant",
    location: "India",
    period: "Professional Employment",
    description:
      "Working in enterprise .NET development, applying structured software engineering practices, clean code principles, and collaborative delivery workflows.",
    highlights: [
      "Specializing in .NET application development with C#, ASP.NET Core/MVC, and SQL Server.",
      "Building and maintaining reliable backend logic, API integrations, and relational data workflows.",
      "Following enterprise code quality, testing, and version-control standards.",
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
      "Developed full-stack modules using C#, ASP.NET Core/MVC, Entity Framework Core, Angular, and SQL Server.",
      "Designed and tested RESTful APIs using Swagger and Postman.",
      "Strengthened foundational skills in debugging, schema design, and responsive UI integration.",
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
      "Built academic and personal full-stack projects including NOVA PETZLIFE and WEBORA.",
      "Developed strong grounding in object-oriented programming, relational databases, and system design.",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your business goals, target users, constraints, and existing systems before writing a single line of code.",
    deliverable: "Clear scope & shared goals",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Break features into practical milestones, define data models, and align on the technical stack and timeline.",
    deliverable: "Technical plan & milestones",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Establish clean UI structure, responsive layouts, and layered API/database architecture built for clarity.",
    deliverable: "UI flow & API contracts",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Build modular, readable, strongly typed code across backend services, database layers, and frontend components.",
    deliverable: "Clean, versioned codebase",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Verify API endpoints with Swagger and Postman, validate edge cases, and check responsiveness across devices.",
    deliverable: "Verified endpoints & UI",
  },
  {
    number: "06",
    title: "Delivery",
    description:
      "Deploy cleanly, provide setup and environment documentation, and ensure a smooth, confident handoff.",
    deliverable: "Live build & documentation",
  },
];

export const CREDIBILITY_SIGNALS: CredibilitySignal[] = [
  {
    category: "Enterprise Foundation",
    title: "Trained in Cognizant .NET Engineering",
    description:
      "Hands-on experience as a Programmer Analyst Trainee and .NET Full-Stack Intern—bringing structured enterprise discipline to freelance builds.",
  },
  {
    category: "Contract Clarity",
    title: "Documented APIs & Clean Handoffs",
    description:
      "Every API is verified with Swagger and Postman, and every project ships with clear setup instructions so your team is never locked out.",
  },
  {
    category: "Transparent Communication",
    title: "Business-First Problem Solving",
    description:
      "I focus on what solves your actual workflow bottleneck—communicating trade-offs clearly without unnecessary complexity or inflated claims.",
  },
];
