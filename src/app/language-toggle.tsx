"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { copy, localizedPath, type Locale } from "@/lib/i18n";
import { setPendingHash } from "@/app/hash-scroll-manager";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const englishPath = pathname.replace(/^\/es(?=\/|$)/, "") || "/";
  const other: Locale = locale === "en" ? "es" : "en";
  const target = localizedPath(other, englishPath);
  const label = other === "en" ? "English" : "Español";

  const otherLink = (
    <Link
      href={target}
      lang={other}
      hrefLang={other}
      aria-label={label}
      className="language-option"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = window.location.hash;
        if (!hash) return;
        event.preventDefault();
        setPendingHash(hash);
        router.push(target + hash);
      }}
    >
      {other.toUpperCase()}
    </Link>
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
