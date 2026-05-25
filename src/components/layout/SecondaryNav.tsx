import Link from "next/link";
import { secondaryContactNavItem, secondaryNavItems } from "@/config/nav";
import { NavCtaGroup } from "@/components/ui/NavCtaGroup";
import { NavLogo } from "@/components/ui/NavLogo";

export function SecondaryNav() {
  return (
    <nav className="gallery-nav">
      <div className="gallery-nav-brand">
        <Link
          href="/"
          className="gallery-nav-control gallery-nav-mark"
          aria-label="Back to home"
        >
          <NavLogo />
        </Link>
      </div>

      <NavCtaGroup
        items={secondaryNavItems}
        contactItem={secondaryContactNavItem}
      />
    </nav>
  );
}
