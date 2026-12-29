"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { copy, localizedPath, type Locale } from "@/lib/i18n";
import { SectionLink } from "@/app/section-link";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("pageshow", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("pageshow", syncHash);
    };
  }, [pathname]);

  const englishPath = pathname.replace(/^\/es(?=\/|$)/, "") || "/";
  const other: Locale = locale === "en" ? "es" : "en";
  const target = localizedPath(other, englishPath);
  const label = other === "en" ? "English" : "Español";

  const otherLink = (
    <SectionLink
      href={target + hash}
      lang={other}
      hrefLang={other}
      aria-label={label}
      className="language-option"
    >
      {other.toUpperCase()}
    </SectionLink>
  );

  return (
    <div className="language-toggle" role="group" aria-label={copy[locale].language}>
      {locale === "en" ? (
        <span className="language-option language-active" aria-current="true" lang="en">EN</span>
      ) : otherLink}
      <span className="language-divider" aria-hidden="true">/</span>
      {locale === "es" ? (
        <span className="language-option language-active" aria-current="true" lang="es">ES</span>
      ) : otherLink}
    </div>
  );
}
