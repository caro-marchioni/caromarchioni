export type NavItem = {
  href: string;
  label: string;
};

export const navBrand = {
  initials: ["C", "M"],
  name: "Carolina Marchioni",
  role: "Digital Operations & Quality",
};

export const homeNavItems: NavItem[] = [
  { href: "#expertise", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
];

export const secondaryNavItems: NavItem[] = [
  { href: "/#expertise", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
];

export const homeContactNavItem: NavItem = {
  href: "#contact",
  label: "Contact",
};

export const secondaryContactNavItem: NavItem = {
  href: "/#contact",
  label: "Contact",
};
