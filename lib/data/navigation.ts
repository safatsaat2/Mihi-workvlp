export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const mainNav: NavItem[] = [
  {
    label: "Service",
    href: "/services",
    children: [
      {
        label: "Coworking Desks",
        href: "/services/coworking-desks",
        description: "Hot desks and dedicated desks in the open studio.",
      },
      {
        label: "Private Offices",
        href: "/services/private-offices",
        description: "Lockable suites for teams of 2 to 40 people.",
      },
      {
        label: "Meeting Rooms",
        href: "/services/meeting-rooms",
        description: "Book by the hour with AV and catering included.",
      },
      {
        label: "Virtual Office",
        href: "/services/virtual-office",
        description: "A prestige business address and mail handling.",
      },
      {
        label: "Event Space",
        href: "/services/event-space",
        description: "Host launches, workshops and community nights.",
      },
    ],
  },
  {
    label: "Agency",
    href: "/about",
    children: [
      { label: "About Workvlp", href: "/about", description: "The studio, the story and the standards." },
      { label: "Our Spaces", href: "/spaces", description: "Take a floor-by-floor look around." },
      { label: "Pricing", href: "/pricing", description: "Simple monthly plans, no hidden fees." },
      { label: "Gallery", href: "/gallery", description: "Photography from across the building." },
    ],
  },
  {
    label: "Case study",
    href: "/case-studies",
    children: [
      { label: "All Case Studies", href: "/case-studies", description: "How teams grew inside Workvlp." },
      { label: "Northbeam Labs", href: "/case-studies/northbeam-labs", description: "From 4 desks to a 30-person floor." },
      { label: "Lumen Studio", href: "/case-studies/lumen-studio", description: "A design agency that ditched the lease." },
      { label: "Verdant Health", href: "/case-studies/verdant-health", description: "Hybrid HQ for a distributed team." },
    ],
  },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog", description: "Ideas on work, focus and community." },
      { label: "FAQ", href: "/faq", description: "Everything about membership, answered." },
      { label: "Book a Tour", href: "/book-a-tour", description: "See the space before you commit." },
      { label: "Contact", href: "/contact", description: "Talk to the community team." },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavChild[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Spaces", href: "/spaces" },
      { label: "Gallery", href: "/gallery" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Coworking Desks", href: "/services/coworking-desks" },
      { label: "Private Offices", href: "/services/private-offices" },
      { label: "Meeting Rooms", href: "/services/meeting-rooms" },
      { label: "Virtual Office", href: "/services/virtual-office" },
      { label: "Event Space", href: "/services/event-space" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Book a Tour", href: "/book-a-tour" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Membership Terms", href: "/terms#membership" },
      { label: "Cookie Notice", href: "/privacy#cookies" },
    ],
  },
];
