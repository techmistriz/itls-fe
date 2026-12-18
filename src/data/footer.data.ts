export interface ContactPerson {
  name: string;
  role: string;
  email: string;
  phone: string;
}

export interface SummitShowcase {
  title: string;
  description: string;
  location: string;
  linkLabel: string;
  linkHref: string;
}

export interface ExploreLink {
  label: string;
  href: string;
}

export const contactPeople: ContactPerson[] = [
  {
    name: "Neelima Maheshwari",
    role: "Sr. Manager – Brand Innovation",
    email: "neelima.maheshwari@witnesslive.in",
    phone: "+91-8800841600",
  },
  {
    name: "Bhupinder Kaur",
    role: "Sr. Manager – Brand Innovation",
    email: "bhupinder@witnesslive.in",
    phone: "+91-9654155065",
  },
];

export const summitShowcase: SummitShowcase[] = [
  {
    title:
      "The 12th Annual Real Estate & Construction Legal Summit 2026 / New Delhi",
    description: "Real Estate / Infra / Construction & More",
    location: "",
    linkLabel: "www.rcls.in",
    linkHref: "https://rcls.in/",
  },
  {
    title: "The 11th Annual IT Legal Summit 2026 / Bengaluru",
    description: "IT / ITeS / e-Commerce / Gaming & More",
    location: "",
    linkLabel: "www.itlegalsummit.com",
    linkHref: "https://www.itlegalsummit.com/",
  },
  {
    title: "The 12th Annual Grand Masters 2026",
    description: "A 7-city pan-India General Counsel Summit Series",
    location:
      "Hyderabad Edition, Pune Edition, Chennai Edition, Ahmedabad Edition, New Delhi Edition, Mumbai Edition, Bengaluru Edition",
    linkLabel: "www.grandmasters.in",
    linkHref: "https://www.grandmasters.in/",
  },
  {
    title:
      "The 11th Annual Media, Advertising & Entertainment Legal Summit 2026 / Mumbai",
    description: "A Cross-Sectional Legal Dig on M&E Sector & More",
    location: "",
    linkLabel: "www.maels.in",
    linkHref: "https://maels.in/",
  },
  {
    title: "The 12th Annual Pharma Legal & Compliance Summit 2026 / Mumbai",
    description: "Pharma / Healthcare / Medical Devices & More",
    location: "",
    linkLabel: "www.plcs.co.in",
    linkHref: "https://www.plcs.co.in/",
  },
  {
    title: "The 9th Annual Banking & Finance Legal Summit 2026 / Mumbai",
    description: "Banking / Crypto / Fintech & More",
    location: "",
    linkLabel: "www.bfls.in",
    linkHref: "https://bfls.in/",
  },
];

export const exploreLinks: ExploreLink[] = [
  {
    label: "READ & SUBSCRIBE",
    href: "https://www.magzter.com/IN/SRIGRO-INTERACTIVE-PVT-LTD/Lex-Witness/Business/",
  },
  { label: "OUR BRAND DECK", href: "/contact" },
  { label: "PRIVACY POLICY", href: "/privacy-policy" },
  { label: "REFUND POLICY", href: "/refund-policy" },
  { label: "TERMS & CONDITIONS", href: "/terms-conditions" },
];
