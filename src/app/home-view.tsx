import { HomeIntro, ShiftLeftSection } from "@/app/home-intro";
import { ServicesSection, ServicesExpertise } from "@/app/services-view";
import { GalleryNav } from "@/app/gallery-nav";
import { SectionLink } from "@/app/section-link";
import { ContactSection } from "@/components/home/ContactSection";
import { copy, getResume, type Locale } from "@/lib/i18n";

export default function HomeView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];

  return (
    <main className="gallery-shell editorial-shell immersive-homepage min-h-screen">

      <GalleryNav locale={locale} />

      <HomeIntro locale={locale} />

      <ServicesSection locale={locale} embedded />

      <ShiftLeftSection locale={locale} />

      <div id="expertise" className="services-page consulting-shell" data-nav-theme="light">
        <ServicesExpertise locale={locale} />
      </div>

      <ContactSection locale={locale} />

      <footer className="gallery-footer">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <SectionLink href="#top" className="footer-top-link">
          {t.backTop} <span aria-hidden="true">↑</span>
        </SectionLink>
      </footer>
    </main>
  );
}
