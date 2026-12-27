"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SectionLink } from "@/app/section-link";
import { LanguageToggle } from "@/app/language-toggle";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

export function GalleryNav({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const navRef = useRef<HTMLElement>(null);
  const [lightNav, setLightNav] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    const homepage = nav?.closest(".immersive-homepage");
    if (!nav || !homepage) return;

    const lightSections = Array.from(
      homepage.querySelectorAll<HTMLElement>(':scope > [data-nav-theme="light"]')
    );

    let frame: number | null = null;
    const syncNav = () => {
      const boundary = nav.getBoundingClientRect().bottom + 1;
      setLightNav(lightSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= boundary && rect.bottom > boundary;
      }));
    };
    const scheduleSync = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        syncNav();
      });
    };

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    window.addEventListener("pageshow", scheduleSync);
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(scheduleSync)
      : null;
    observer?.observe(homepage);
    observer?.observe(nav);
    lightSections.forEach((section) => observer?.observe(section));
    syncNav();

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("pageshow", scheduleSync);
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav ref={navRef} className="gallery-nav" data-theme={lightNav ? "light" : "dark"}>
      <div className="gallery-nav-brand">
        <SectionLink href="#top" className="gallery-nav-control gallery-nav-mark" aria-label={t.backTop}>
          CMR
        </SectionLink>
        <span className="editorial-wordmark">Carolina Marchioni Reyes</span>
      </div>
      <div className="gallery-nav-actions">
        <LanguageToggle locale={locale} />
        <Link href={localizedPath(locale, "/about")} className="gallery-nav-control gallery-link">
          <span className="gallery-link-label">{t.about}</span>
        </Link>
        <SectionLink href="#services" className="gallery-nav-control gallery-link">
          <span className="gallery-link-label">{t.services}</span>
        </SectionLink>
        <SectionLink href="#contact" className="gallery-nav-control gallery-connect">
          {t.contact}
        </SectionLink>
      </div>
    </nav>
  );
}
