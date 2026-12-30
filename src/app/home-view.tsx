import { HomeIntro, ShiftLeftSection } from "@/app/home-intro";
import { ServicesSection, ServicesExpertise } from "@/app/services-view";
import { GalleryNav } from "@/app/gallery-nav";
import { GalleryFooter } from "@/app/gallery-footer";
import { ContactSection } from "@/components/home/ContactSection";
import { type Locale } from "@/lib/i18n";

export default function HomeView({ locale }: { locale: Locale }) {

  return (
    <main id="top" className="gallery-shell editorial-shell immersive-homepage min-h-screen">

      <GalleryNav locale={locale} />

      <HomeIntro locale={locale} />

      <ServicesSection locale={locale} embedded />

      <ShiftLeftSection locale={locale} />

      <div id="expertise" className="services-page consulting-shell" data-nav-theme="light">
        <ServicesExpertise locale={locale} />
      </div>

      <ContactSection locale={locale} />

      <GalleryFooter locale={locale} />
    </main>
  );
}
