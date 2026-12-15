import type { Service } from "@/types/portfolio";

export const SERVICES: Service[] = [
  {
    id: "custom-fullstack",
    number: "01",
    featured: true,
    title: "Custom Full-Stack Web Development",
    summary:
      "End-to-end web applications engineered from SQL Server schema to responsive Angular or TypeScript UI—built to replace fragmented spreadsheets and brittle prototypes with maintainable production software.",
    deliverables: [
      "Layered ASP.NET Core backend & responsive frontend",
      "Normalized SQL Server schema & EF Core data layer",
      "Swagger/Postman verified APIs & setup documentation",
    ],
    technologies: ["ASP.NET Core", "C#", "Angular", "TypeScript", "SQL Server"],
    ctaLabel: "Discuss a full-stack project",
    contactProjectType: "Custom Full-Stack Web App",
  },
  {
    id: "dotnet-development",
    number: "02",
    title: ".NET Application Development",
    summary:
      "Server-side business portals and web applications on C#, ASP.NET Core/MVC, and Entity Framework Core with clean validation and predictable error handling.",
    deliverables: [
      "Layered ASP.NET Core / MVC modules",
      "Entity Framework Core migrations & queries",
    ],
    technologies: ["C#", ".NET", "ASP.NET Core", "MVC", "EF Core"],
    ctaLabel: "Discuss a .NET build",
    contactProjectType: ".NET / ASP.NET Core Application",
  },
  {
    id: "rest-api-integration",
    number: "03",
    title: "REST API Development & Integration",
    summary:
      "Well-documented RESTful APIs and third-party integrations with explicit DTO contracts, Swagger docs, and Postman verification.",
    deliverables: [
      "Versionable REST endpoints & DTOs",
      "Swagger OpenAPI & Postman collections",
    ],
    technologies: ["ASP.NET Core Web API", "REST", "Swagger", "Postman"],
    ctaLabel: "Discuss an API project",
    contactProjectType: "REST API Development & Integration",
  },
  {
    id: "database-design",
    number: "04",
    title: "Database Design & SQL Server",
    summary:
      "Normalized relational schema modeling, Entity Framework Core configurations, and structured queries that protect data integrity.",
    deliverables: [
      "Relational SQL Server schema & constraints",
      "EF Core entity mapping & query tuning",
    ],
    technologies: ["SQL Server", "Entity Framework Core", "T-SQL"],
    ctaLabel: "Discuss database architecture",
    contactProjectType: "Database Design & SQL Server",
  },
  {
    id: "maintenance-bugfixes",
    number: "05",
    title: "Existing Application Enhancement",
    summary:
      "Targeted debugging, refactoring, API fixes, and incremental feature delivery for existing .NET, Angular, and SQL Server codebases.",
    deliverables: [
      "Root-cause diagnosis & clean fixes",
      "Incremental improvements without forced rewrites",
    ],
    technologies: ["C#", ".NET", "Angular", "SQL Server", "Postman"],
    ctaLabel: "Get help with an existing app",
    contactProjectType: "Bug Fixes & Maintenance",
  },
];
