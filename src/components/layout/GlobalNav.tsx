"use client";

import { useEffect, useState } from "react";

import { SectionLink } from "@/app/section-link";
import { homeContactNavItem, homeNavItems } from "@/config/nav";
import { NavCtaGroup } from "@/components/ui/NavCtaGroup";
import { NavLogo } from "@/components/ui/NavLogo";

export function GlobalNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav className={`gallery-nav photo-home-nav${scrolled ? " photo-home-nav-scrolled" : ""}`} aria-label="Main navigation">
      <div className="gallery-nav-brand">
        <SectionLink
          href="#top"
          className="gallery-nav-control gallery-nav-mark"
          aria-label="Back to top"
        >
          <NavLogo />
        </SectionLink>
      </div>

      <NavCtaGroup items={homeNavItems} contactItem={homeContactNavItem} />
    </nav>
  );
}
