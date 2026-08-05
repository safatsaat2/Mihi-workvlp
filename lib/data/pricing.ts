export type Plan = {
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  unit: string;
  featured?: boolean;
  features: string[];
  cta: { label: string; href: string };
};

export const plans: Plan[] = [
  {
    name: "Flex Desk",
    tagline: "For freelancers who work wherever the day takes them.",
    monthly: 189,
    yearly: 1890,
    unit: "per person",
    features: [
      "Hot desk in the open studio",
      "Weekday access, 7:00 AM – 9:00 PM",
      "5 hours of meeting room credit",
      "Unlimited barista coffee",
      "2 guest day passes each month",
      "All community events included",
    ],
    cta: { label: "Start with Flex", href: "/book-a-tour?plan=flex-desk" },
  },
  {
    name: "Dedicated Desk",
    tagline: "Your own desk, your own chair, your own drawer.",
    monthly: 349,
    yearly: 3490,
    unit: "per person",
    featured: true,
    features: [
      "Reserved desk with lockable pedestal",
      "24/7 keycard access",
      "12 hours of meeting room credit",
      "Business address and mail handling",
      "4 guest day passes each month",
      "Priority event invitations",
    ],
    cta: { label: "Claim a Desk", href: "/book-a-tour?plan=dedicated-desk" },
  },
  {
    name: "Private Office",
    tagline: "A lockable suite for teams that need their own door.",
    monthly: 690,
    yearly: 6900,
    unit: "per desk",
    features: [
      "Furnished suite for 2 – 40 people",
      "Your branding on the door",
      "20 hours of meeting room credit",
      "Dedicated network and optional VLAN",
      "Daily cleaning and restocking",
      "Unlimited guest passes",
    ],
    cta: { label: "Book a Viewing", href: "/book-a-tour?plan=private-office" },
  },
];

export const addOns = [
  { name: "Extra meeting room hours", price: "$45 / hour" },
  { name: "Permanent locker", price: "$15 / month" },
  { name: "Reserved parking bay", price: "$120 / month" },
  { name: "Mail forwarding", price: "$20 / month" },
  { name: "Additional keycard", price: "$10 one-off" },
  { name: "Event hall hire (members)", price: "from $315 / evening" },
];

export const pricingComparison: {
  feature: string;
  values: [string, string, string];
}[] = [
  { feature: "Workspace", values: ["Hot desk", "Reserved desk", "Private suite"] },
  { feature: "Building access", values: ["Weekdays", "24/7", "24/7"] },
  { feature: "Meeting room credit", values: ["5 hrs", "12 hrs", "20 hrs"] },
  { feature: "Guest passes", values: ["2 / month", "4 / month", "Unlimited"] },
  { feature: "Business address", values: ["—", "Included", "Included"] },
  { feature: "Storage", values: ["Day locker", "Pedestal drawer", "In-suite storage"] },
  { feature: "Dedicated network", values: ["—", "—", "Included"] },
  { feature: "Notice period", values: ["30 days", "30 days", "60 days"] },
];
