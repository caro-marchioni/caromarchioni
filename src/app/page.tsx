"use client";

import { ContactModal } from "@/components/home/ContactModal";
import { ContactSection } from "@/components/home/ContactSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroSection } from "@/components/home/HeroSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { ThankYouModal } from "@/components/home/ThankYouModal";
import { GlobalNav } from "@/components/layout/GlobalNav";
import { PageShell } from "@/components/layout/PageShell";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useContactForm } from "@/hooks/useContactForm";

export default function Home() {
  const {
    inquiryStatus,
    isContactOpen,
    isSubmittingInquiry,
    isThankYouOpen,
    handleInquirySubmit,
    setIsContactOpen,
  } = useContactForm();

  return (
    <PageShell nav={<GlobalNav />} overflowHidden>
      <HeroSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection onOpenContact={() => setIsContactOpen(true)} />

      {isContactOpen ? (
        <ContactModal
          inquiryStatus={inquiryStatus}
          isSubmittingInquiry={isSubmittingInquiry}
          onClose={() => setIsContactOpen(false)}
          onSubmit={handleInquirySubmit}
        />
      ) : null}

      {isThankYouOpen ? <ThankYouModal /> : null}

      <SiteFooter />
    </PageShell>
  );
}
