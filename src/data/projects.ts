import type { Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    slug: "nova-petzlife",
    title: "NOVA PETZLIFE",
    tagline:
      "Full-stack pet care and service management web application built for structured workflows and reliable relational data handling.",
    category: "Full-Stack Web Application",
    classification: "Personal Project",
    status: "Case Study Ready — Live deployment & public repository pending link configuration",
    thumbnail: "/images/projects/nova-petzlife.svg",
    thumbnailAlt: "NOVA PETZLIFE application architecture preview",
    techStack: [
      "C#",
      ".NET",
      "ASP.NET Core / MVC",
      "Entity Framework Core",
      "SQL Server",
      "REST APIs",
      "Swagger",
    ],
    keyFunctionality: [
      "Structured entity modeling for pet profiles, care records, and service workflows",
      "RESTful API endpoints with server-side validation and clean response contracts",
      "Relational SQL Server persistence managed via Entity Framework Core",
      "Interactive API documentation and endpoint verification through Swagger and Postman",
    ],
    contribution:
      "Designed and implemented the backend architecture, relational database schema, REST API endpoints, and core full-stack application workflows.",
    problem:
      "Pet care and service workflows often rely on fragmented records and manual tracking, making it difficult to keep client, pet, and service histories consistent and accessible.",
    objective:
      "Build a structured, maintainable web application with a clean data model, predictable API contracts, and straightforward user flows for managing pet care records and services.",
    proposedSolution:
      "A layered .NET web application backed by SQL Server and Entity Framework Core, exposing documented REST endpoints and structured MVC/frontend views for reliable day-to-day operations.",
    architectureDecisions: [
      "Separated domain models, data access, and controller/endpoint logic to keep business rules testable and easy to evolve.",
      "Used Entity Framework Core with explicit schema relationships to maintain referential integrity across pet and service entities.",
      "Documented and tested API endpoints with Swagger and Postman to ensure predictable request and error-handling behavior.",
    ],
    architectureLayers: [
      {
        layer: "Presentation & Views",
        tech: "ASP.NET Core MVC / Razor & Client UI",
        detail: "Structured forms, validation feedback, and service workflow views.",
      },
      {
        layer: "Application & API",
        tech: "C# · ASP.NET Core Controllers · DTOs",
        detail: "Server-side validation, business rules, and Swagger-documented endpoints.",
      },
      {
        layer: "Data Persistence",
        tech: "Entity Framework Core · SQL Server",
        detail: "Normalized tables, foreign-key integrity, and parameterized queries.",
      },
    ],
    securityConsiderations: [
      "Enforced server-side model validation and explicit DTO boundaries so raw database entities are never over-posted.",
      "Used Entity Framework Core parameterized queries to prevent SQL injection across CRUD operations.",
      "Returned structured, non-leaking validation errors without exposing stack traces or internal connection details.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Keeping relational records consistent across multiple interconnected pet and service workflows.",
        solution:
          "Modeled normalized SQL Server tables with Entity Framework Core navigation properties and server-side validation rules.",
      },
      {
        challenge:
          "Ensuring API consumers receive clear, actionable validation feedback without leaking internal server details.",
        solution:
          "Implemented structured DTOs and consistent validation/error responses verified across edge cases in Postman.",
      },
    ],
    verifiedOutcomes: [
      "Delivered a complete, documented full-stack .NET application architecture.",
      "Verified API endpoints and request/response contracts using Swagger and Postman.",
      "Note: Production traffic metrics and public deployment URLs are not listed until a live environment is connected.",
    ],
    contactProjectType: ".NET / ASP.NET Core Application",
    links: {
      liveDemo: {
        url: null,
        label: "Live demo not publicly deployed yet",
      },
      repository: {
        url: null,
        label: "Source repository link pending verification",
      },
    },
  },
  {
    slug: "webora",
    title: "WEBORA",
    tagline:
      "Decoupled full-stack web platform pairing a modular Angular client with typed ASP.NET Core REST APIs and SQL Server.",
    category: "Web Platform & API Architecture",
    classification: "Personal Project",
    status: "Case Study Ready — Live deployment & public repository pending link configuration",
    thumbnail: "/images/projects/webora.svg",
    thumbnailAlt: "WEBORA full-stack web platform preview",
    techStack: [
      "Angular",
      "TypeScript",
      "ASP.NET Core",
      "C#",
      "SQL Server",
      "REST APIs",
      "Postman",
    ],
    keyFunctionality: [
      "Modular frontend components built for responsive desktop and mobile viewports",
      "Decoupled REST API backend handling business logic and data persistence",
      "Structured client-server communication with typed models and error states",
      "End-to-end endpoint testing and payload verification via Postman",
    ],
    contribution:
      "Engineered the full-stack architecture, integrating a responsive Angular interface with .NET REST APIs and SQL Server storage.",
    problem:
      "Many early-stage web platforms suffer from tightly coupled UI and backend logic, leading to brittle updates and inconsistent user experiences across devices.",
    objective:
      "Create a cleanly decoupled web platform where the frontend interface and backend APIs can evolve independently while maintaining type safety and responsive usability.",
    proposedSolution:
      "Paired a modular Angular/TypeScript frontend with an ASP.NET Core REST API and SQL Server database, enforcing clear API contracts and responsive layout patterns.",
    architectureDecisions: [
      "Adopted a decoupled client-server architecture communicating exclusively through versionable REST APIs.",
      "Enforced strict TypeScript interfaces on the frontend to mirror backend DTO structures and catch contract mismatches early.",
      "Structured reusable UI components to keep layouts consistent across mobile, tablet, and desktop breakpoints.",
    ],
    architectureLayers: [
      {
        layer: "Frontend Client",
        tech: "Angular · TypeScript · Responsive CSS",
        detail: "Modular UI components, typed service layer, and predictable loading/error states.",
      },
      {
        layer: "REST API Layer",
        tech: "ASP.NET Core Web API · C# · DTOs",
        detail: "Stateless HTTP endpoints, request validation, and Postman-verified contracts.",
      },
      {
        layer: "Database Layer",
        tech: "SQL Server · Relational Schema",
        detail: "Structured persistence decoupled from presentation concerns.",
      },
    ],
    securityConsiderations: [
      "Separated frontend models from backend persistence via typed DTO contracts and strict server-side input validation.",
      "Configured explicit CORS and clean HTTP status semantics between the Angular client and ASP.NET Core API.",
      "Handled API failure states gracefully in the UI without exposing internal server exceptions.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Coordinating asynchronous API state, loading indicators, and validation errors cleanly in the UI.",
        solution:
          "Centralized API service calls with predictable response handling and clear user-facing feedback states.",
      },
      {
        challenge:
          "Maintaining clean separation between presentation components and data-fetching logic.",
        solution:
          "Extracted dedicated service modules for API communication, keeping UI components focused on rendering and interaction.",
      },
    ],
    verifiedOutcomes: [
      "Established a decoupled full-stack pattern separating Angular UI from ASP.NET Core APIs.",
      "Validated API endpoints and payload contracts with Postman.",
      "Note: Public demo and repository links can be added in src/data/projects.ts once published.",
    ],
    contactProjectType: "Custom Full-Stack Web App",
    links: {
      liveDemo: {
        url: null,
        label: "Live demo not publicly deployed yet",
      },
      repository: {
        url: null,
        label: "Source repository link pending verification",
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
