export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Founder Desk", href: "/about-us#founder" },
      { label: "Journey of Growth", href: "/about-us#journey" },
      { label: "Appreciation", href: "/appreciation" },
      { label: "Gallery", href: "/gallery" },
      { label: "Policy", href: "/policy" },
    ],
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    children: [
      { label: "Completed Projects", href: "/portfolio/completed" },
      { label: "On Going Projects", href: "/portfolio/ongoing" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Clientele", href: "/clientele" },
      { label: "Authorized Applicators", href: "/authorized-applicators" },
    ],
  },
  { label: "Clientele Testimonials", href: "/clientele-testimonials" },
  { label: "Contact us", href: "/contact-us" },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Contact us", href: "/contact-us" },
];
