import { SectionLink } from "@/app/section-link";
import type { NavItem } from "@/config/nav";

type NavCtaGroupProps = {
  items: NavItem[];
  contactItem: NavItem;
};

export function NavCtaGroup({ items, contactItem }: NavCtaGroupProps) {
  return (
    <div className="gallery-nav-actions">
      {items.map((item) => (
        <SectionLink
          key={item.label}
          href={item.href}
          className="gallery-nav-control gallery-link"
        >
          <span className="gallery-link-label">{item.label}</span>
        </SectionLink>
      ))}

      <SectionLink
        href={contactItem.href}
        className="gallery-nav-control gallery-connect"
      >
        {contactItem.label}
      </SectionLink>
    </div>
  );
}
