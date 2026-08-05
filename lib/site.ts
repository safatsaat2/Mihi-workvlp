export const site = {
  name: "Workvlp",
  tagline: "Coworking Space",
  description:
    "Flexible coworking, private offices, and meeting rooms designed to boost your productivity and creativity.",
  url: "https://workvlp.com",
  email: "hello@workvlp.com",
  phone: "+1 (415) 555-0148",
  phoneHref: "tel:+14155550148",
  address: {
    line1: "218 Fillmore Street, Suite 400",
    line2: "San Francisco, CA 94117",
  },
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 9:00 PM" },
    { days: "Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Members only, 24/7 access" },
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X", href: "https://x.com" },
  ],
} as const;
