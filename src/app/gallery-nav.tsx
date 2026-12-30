"use client";

import Link from "next/link";
import { getGalleryNavTheme } from "@/lib/gallery-nav-theme.mjs";
import { useEffect, useRef, useState } from "react";
import { SectionLink } from "@/app/section-link";
import { LanguageToggle } from "@/app/language-toggle";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

type GalleryNavProps = {
  locale: Locale;
  current?: "home" | "about" | "experience" | "contact";
};

export function GalleryNav({ locale, current = "home" }: GalleryNavProps) {
  const onHome = current === "home";
  const home = onHome ? "" : localizedPath(locale, "/");
  const BrandLink = onHome ? SectionLink : Link;
  const t = copy[locale];
  const navRef = useRef<HTMLElement>(null);
  const [lightNav, setLightNav] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const nav = navRef.current;
    const pageShell = nav?.closest(
      ".immersive-homepage, .editorial-about, .contact-page-shell"
    );
    if (!nav || !pageShell) return;

    const lightSections = Array.from(
      pageShell.querySelectorAll<HTMLElement>(
        ':scope > [data-nav-theme="light"], :scope > main > [data-nav-theme="light"]'
      )
    );

    let frame: number | null = null;
    let returnToTopTimer: number | null = null;

    const endReturnToTop = () => {
      if (returnToTopTimer !== null) {
        window.clearTimeout(returnToTopTimer);
        returnToTopTimer = null;
      }

      delete nav.dataset.returningToTop;
    };

    const scheduleReturnEnd = (delay = 350) => {
      if (returnToTopTimer !== null) {
        window.clearTimeout(returnToTopTimer);
      }

      returnToTopTimer = window.setTimeout(endReturnToTop, delay);
    };

    const handleBackToTop = (event: MouseEvent) => {
      if (!window.matchMedia("(max-width: 760px)").matches) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;

      if (!(event.target instanceof Element)) return;
      if (!event.target.closest('a.footer-top-link[href="#top"]')) return;

      nav.dataset.returningToTop = "true";
      scheduleReturnEnd(1000);
    };

    const syncNav = () => {
      if (nav.dataset.returningToTop === "true") {
        scheduleReturnEnd();
      }

      const topTolerance = window.matchMedia("(max-width: 760px)").matches
        ? 8
        : 0;
      const scrollY = window.scrollY;
      setAtTop(scrollY <= topTolerance);

      const boundary = nav.getBoundingClientRect().bottom + 1;
      const theme = getGalleryNavTheme(
        scrollY,
        boundary,
        lightSections.map(section => section.getBoundingClientRect()),
        topTolerance
      );

      setLightNav(theme === "light");
    };
    const scheduleSync = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        syncNav();
      });
    };

    window.addEventListener("click", handleBackToTop, true);
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    window.addEventListener("pageshow", scheduleSync);
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(scheduleSync)
      : null;
    observer?.observe(pageShell);
    observer?.observe(nav);
    lightSections.forEach((section) => observer?.observe(section));
    syncNav();

    return () => {
      window.removeEventListener("click", handleBackToTop, true);
      endReturnToTop();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("pageshow", scheduleSync);
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav ref={navRef} className="gallery-nav" data-theme={lightNav ? "light" : "dark"} data-at-top={atTop}>
      <a className="skip-link" href="#main-content">{t.skipNavigation}</a>
      <div className="gallery-nav-brand">
        <BrandLink
          href={onHome ? "#top" : home}
          className="gallery-nav-control gallery-nav-mark"
          aria-label={onHome ? t.backTop : t.backHome}
        >
          CMR
        </BrandLink>
        <span className="editorial-wordmark">Caro Marchioni Reyes</span>
      </div>
      <div className="gallery-nav-actions">
        <Link
          href={localizedPath(locale, "/about")}
          className="gallery-nav-control gallery-link"
          aria-current={current === "about" ? "page" : undefined}
        >
          <span className="gallery-link-label">{t.about}</span>
        </Link>
        <SectionLink
          href={localizedPath(locale, "/contact")}
          className="gallery-nav-control gallery-connect"
          aria-current={current === "contact" ? "page" : undefined}
        >
          {t.contact}
        </SectionLink>
        <LanguageToggle locale={locale} />
      </div>
    </nav>
  );
}
