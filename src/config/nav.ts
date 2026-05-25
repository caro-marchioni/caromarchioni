export type NavItem = {
  href: string;
  label: string;
};

export const navBrand = {
  initials: ["C", "M"],
  name: "Carolina Marchioni",
  role: "QA & Automation",
};

export const homeNavItems: NavItem[] = [{ href: "#experience", label: "Work" }];

export const secondaryNavItems: NavItem[] = [
  { href: "/#experience", label: "Work" },
];

export const homeContactNavItem: NavItem = {
  href: "#contact",
  label: "Contact",
};

export const secondaryContactNavItem: NavItem = {
  href: "/#contact",
  label: "Contact",
};
