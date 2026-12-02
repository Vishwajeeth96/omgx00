export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

export const NAV: NavItem[] = [
  { href: "/audit", label: "Audit" },
  { href: "/solutions", label: "Verticals" },
  {
    href: "/engineering",
    label: "Engineering",
    children: [{ href: "/technologies", label: "Technologies" }],
  },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
