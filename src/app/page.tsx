import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CredibilitySection } from "@/components/sections/CredibilitySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { SITE_CONFIG } from "@/data/site";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: SITE_CONFIG.role,
    url: SITE_CONFIG.siteUrl,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Dr. M.G.R. Educational and Research Institute, Chennai",
    },
    worksFor: {
      "@type": "Organization",
      name: "Cognizant",
    },
    knowsAbout: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "ASP.NET MVC",
      "Angular",
      "SQL Server",
      "Entity Framework Core",
      "REST APIs",
      "Swagger",
      "Postman",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <AboutSection />
      <ExperienceSection />
      <ProcessSection />
      <CredibilitySection />
      <ContactSection />
    </>
  );
}
