import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    description: "Strongly typed languages used for application logic and UI.",
    items: ["C#", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Backend & Frameworks",
    description: "Server-side architecture, MVC patterns, and business logic.",
    items: [".NET", "ASP.NET Core", "ASP.NET MVC", "Entity Framework Core"],
  },
  {
    category: "Frontend Development",
    description: "Component-based interfaces and responsive web layouts.",
    items: ["Angular", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    category: "Databases",
    description: "Relational modeling, persistence, and data integrity.",
    items: ["SQL Server", "Relational Schema Design", "EF Core Migrations"],
  },
  {
    category: "API Development & Testing",
    description: "Designing, documenting, and verifying HTTP service contracts.",
    items: ["REST APIs", "Swagger / OpenAPI", "Postman", "JSON / DTOs"],
  },
  {
    category: "Development Tools & Workflow",
    description: "Daily engineering, debugging, and version control tooling.",
    items: ["Git", "GitHub", "Visual Studio", "VS Code"],
  },
];
