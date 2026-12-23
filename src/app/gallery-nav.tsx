"use client";

import Link from "next/link";
import { SectionLink } from "@/app/section-link";
import { LanguageToggle } from "@/app/language-toggle";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

export function GalleryNav({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <nav className="gallery-nav">
      <div className="gallery-nav-brand">
        <SectionLink href="#top" className="gallery-nav-control gallery-nav-mark" aria-label={t.backTop}>
          CMR
        </SectionLink>
        <span className="editorial-wordmark">Carolina Marchioni Reyes</span>
      </div>
      <div className="gallery-nav-actions">
        <LanguageToggle locale={locale} />
        <SectionLink href="#experience" className="gallery-nav-control gallery-link">
          <span className="gallery-link-label">{t.work}</span>
        </SectionLink>
        <Link href={localizedPath(locale, "/services")} className="gallery-nav-control gallery-link">
          <span className="gallery-link-label">{t.services}</span>
        </Link>
        <SectionLink href="#contact" className="gallery-nav-control gallery-connect">
          {t.contact}
        </SectionLink>
      </div>
    </nav>
  );
}
