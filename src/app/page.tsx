import { ContactSection } from "@/components/home/ContactSection";
import { AboutSection } from "@/components/home/AboutSection";
import { EducationSection } from "@/components/home/EducationSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroSection } from "@/components/home/HeroSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { GlobalNav } from "@/components/layout/GlobalNav";
import { PageShell } from "@/components/layout/PageShell";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function Home() {
  return (
    <PageShell nav={<GlobalNav />} overflowHidden>
      <HeroSection />
      <SkillsSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <SiteFooter />
    </PageShell>
  );
}
