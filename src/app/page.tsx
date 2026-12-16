import fs from "node:fs";
import path from "node:path";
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
  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), "public/images/sumit-kumar-portrait.jpeg")
  );
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sumit Kumar",
    jobTitle: "Software Engineer",
    url: SITE_CONFIG.siteUrl,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Dr. M.G.R. Educational and Research Institute, Chennai",
    },
    worksFor: {
      "@type": "Organization",
      name: "Cognizant",
    },
    brand: {
      "@type": "Organization",
      name: "Velanture",
    },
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
      <AboutSection hasPortrait={hasPortrait} />
      <ExperienceSection />
      <ProcessSection />
      <CredibilitySection />
      <ContactSection />
    </>
  );
}
