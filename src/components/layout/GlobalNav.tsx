"use client";

import { SectionLink } from "@/app/section-link";
import { homeContactNavItem, homeNavItems } from "@/config/nav";
import { NavCtaGroup } from "@/components/ui/NavCtaGroup";
import { NavLogo } from "@/components/ui/NavLogo";

export function GlobalNav() {
  return (
    <nav className="gallery-nav">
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
