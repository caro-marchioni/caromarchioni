import Link from "next/link";
import { SectionLink } from "@/app/section-link";
import { LanguageToggle } from "@/app/language-toggle";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

export function SecondaryNav({ locale, current }: { locale: Locale; current?: "services" }) {
  const t = copy[locale];
  const home = localizedPath(locale, "/");
  return (
    <nav className="gallery-nav">
      <div className="gallery-nav-brand">
        <Link href={home} className="gallery-nav-control gallery-nav-mark" aria-label={t.backHome}>
          CMR
        </Link>
        <span className="editorial-wordmark">Carolina Marchioni Reyes</span>
      </div>
      <div className="gallery-nav-actions">
        <LanguageToggle locale={locale} />
        <Link href={localizedPath(locale, "/about")} className="gallery-nav-control gallery-link">
          <span className="gallery-link-label">{t.about}</span>
        </Link>
        <SectionLink
          href={home + "#services"}
          className="gallery-nav-control gallery-link"
          aria-current={current === "services" ? "page" : undefined}
        >
          <span className="gallery-link-label">{t.services}</span>
        </SectionLink>
        <SectionLink href={home + "#contact"} className="gallery-nav-control gallery-connect">
          {t.contact}
        </SectionLink>
      </div>
    </nav>
  );
}
