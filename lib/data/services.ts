import {
  Building2,
  CalendarRange,
  Laptop,
  Mail,
  PartyPopper,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { images } from "@/lib/images";

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  icon: LucideIcon;
  image: string;
  priceFrom: string;
  priceUnit: string;
  capacity: string;
  features: string[];
  includes: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "coworking-desks",
    title: "Coworking Desks",
    short: "Hot desks and dedicated desks in a light-filled open studio.",
    summary:
      "Roll up with a laptop and get straight to work. Our open studio pairs deep-focus seating with the buzz of a genuine community, so you can choose the energy that suits the task in front of you.",
    icon: Laptop,
    image: images.deskPods,
    priceFrom: "$189",
    priceUnit: "per month",
    capacity: "1 person",
    features: [
      "Ergonomic seating and sit-stand options",
      "Gigabit fibre with a members-only VLAN",
      "Unlimited barista coffee and loose-leaf tea",
      "5 hours of meeting room credit each month",
      "Printing, scanning and secure shredding",
      "Access to every community event",
    ],
    includes: [
      {
        title: "Choose your rhythm",
        description:
          "Hot desk anywhere in the studio, or lock in a dedicated desk with a pedestal drawer that stays yours.",
      },
      {
        title: "Built for long days",
        description:
          "Task lighting, acoustic baffles and biophilic planting keep the room calm even when it is full.",
      },
      {
        title: "No lock-in",
        description:
          "Month-to-month membership with 30 days' notice. Scale up to a private office whenever you're ready.",
      },
    ],
    faqs: [
      {
        question: "Can I bring a guest?",
        answer:
          "Every desk membership includes two guest day passes per month. Extra passes are $25 each and can be booked in the member app.",
      },
      {
        question: "Is there storage for hot deskers?",
        answer:
          "Yes. Day lockers are free and can be claimed each morning, and permanent lockers are $15 per month.",
      },
    ],
  },
  {
    slug: "private-offices",
    title: "Private Offices",
    short: "Lockable suites for teams of 2 to 40 people.",
    summary:
      "Your own front door, your own branding, and none of the overhead. Private offices come fully furnished and serviced, so your team can move in on a Monday and be productive by lunchtime.",
    icon: Building2,
    image: images.privateOffice,
    priceFrom: "$690",
    priceUnit: "per desk / month",
    capacity: "2 – 40 people",
    features: [
      "Fully furnished, move-in ready suites",
      "Your logo on the door and in reception",
      "Private lockable storage for every desk",
      "Dedicated network and optional VLAN",
      "Daily cleaning and restocking",
      "20 hours of meeting room credit each month",
    ],
    includes: [
      {
        title: "Space that grows with you",
        description:
          "Move between suites as headcount changes — most members upgrade at least once in their first year.",
      },
      {
        title: "Make it yours",
        description:
          "Add your own art, plants and signage. Our fit-out team will help hang it at no extra cost.",
      },
      {
        title: "One predictable invoice",
        description:
          "Rent, utilities, internet, cleaning, coffee and reception are all bundled into a single monthly figure.",
      },
    ],
    faqs: [
      {
        question: "How long is the minimum term?",
        answer:
          "Private offices start at a three-month term, then continue month-to-month with 60 days' notice.",
      },
      {
        question: "Can we get 24/7 access?",
        answer:
          "Yes — every private office member receives a keycard with round-the-clock building access.",
      },
    ],
  },
  {
    slug: "meeting-rooms",
    title: "Meeting Rooms",
    short: "Book by the hour, with AV and catering handled.",
    summary:
      "Ten rooms across the building, from a four-person huddle to a twenty-seat boardroom. Each one is wired for hybrid meetings and set up before you arrive.",
    icon: CalendarRange,
    image: images.boardroom,
    priceFrom: "$45",
    priceUnit: "per hour",
    capacity: "4 – 20 people",
    features: [
      "4K displays with wireless screen share",
      "Ceiling microphones and echo cancellation",
      "Whiteboard walls and digital capture",
      "Filtered water, coffee and tea on arrival",
      "Optional catering from the house kitchen",
      "Room reset between every booking",
    ],
    includes: [
      {
        title: "Instant booking",
        description:
          "Reserve in the member app up to eight weeks ahead, and cancel free of charge up to two hours before.",
      },
      {
        title: "Hybrid by default",
        description:
          "Zoom, Teams and Meet are pre-installed and tested every morning by the front-desk team.",
      },
      {
        title: "Open to non-members",
        description:
          "Not a member yet? Rooms can be booked as a day guest at the standard hourly rate.",
      },
    ],
    faqs: [
      {
        question: "Do you provide catering?",
        answer:
          "Yes. Breakfast, sandwich lunches and afternoon platters can be added when you book, with 24 hours' notice.",
      },
      {
        question: "What if my meeting overruns?",
        answer:
          "If the next slot is free we'll extend automatically and bill in 15-minute increments.",
      },
    ],
  },
  {
    slug: "virtual-office",
    title: "Virtual Office",
    short: "A prestige business address with mail handling.",
    summary:
      "Register your company at a well-known address, have your post scanned the day it lands, and drop in whenever you need a desk or a room.",
    icon: Mail,
    image: images.reception,
    priceFrom: "$79",
    priceUnit: "per month",
    capacity: "Unlimited team members",
    features: [
      "Registered business and mailing address",
      "Same-day mail scanning and forwarding",
      "Local phone number and call answering",
      "Two day passes included every month",
      "Discounted meeting room rates",
      "Parcel signing and secure holding",
    ],
    includes: [
      {
        title: "Look established from day one",
        description:
          "Use the address on your website, invoices and company registration documents.",
      },
      {
        title: "Never miss the post",
        description:
          "Mail is scanned to your dashboard within business hours and forwarded weekly if you prefer paper.",
      },
      {
        title: "Drop in whenever",
        description:
          "Two included day passes a month mean you always have somewhere to land between meetings.",
      },
    ],
    faqs: [
      {
        question: "Can I register my company at this address?",
        answer:
          "Yes. We provide the documentation required for company registration once your ID check clears.",
      },
      {
        question: "How quickly can I start?",
        answer:
          "Most virtual office accounts are live within one business day of signing up.",
      },
    ],
  },
  {
    slug: "event-space",
    title: "Event Space",
    short: "Host launches, workshops and community nights.",
    summary:
      "A flexible 120-capacity hall with a bar, staging and full AV. We handle set-up, sound checks and pack-down so you can concentrate on your guests.",
    icon: PartyPopper,
    image: images.eventSpace,
    priceFrom: "$450",
    priceUnit: "per evening",
    capacity: "Up to 120 guests",
    features: [
      "Theatre, cabaret or standing layouts",
      "PA system, wireless mics and stage lighting",
      "Live-stream and recording package",
      "Licensed bar and catering partners",
      "Dedicated event host on the night",
      "Full set-up and pack-down included",
    ],
    includes: [
      {
        title: "One point of contact",
        description:
          "An events lead runs the plan with you from first enquiry through to the final invoice.",
      },
      {
        title: "Tested before doors",
        description:
          "Sound, lighting and slides are checked an hour before your guests arrive — every single time.",
      },
      {
        title: "Member rates",
        description:
          "Workvlp members receive 30% off evening hire and free use of the breakout lounge.",
      },
    ],
    faqs: [
      {
        question: "How late can events run?",
        answer:
          "The hall is licensed until 11:00 PM Sunday to Thursday, and until 1:00 AM on Friday and Saturday.",
      },
      {
        question: "Can we bring our own caterer?",
        answer:
          "Absolutely, provided they hold current public liability insurance and food hygiene certification.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
