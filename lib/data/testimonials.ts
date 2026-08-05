import { images } from "@/lib/images";

export type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Jennifer Lee",
    role: "Marketing Director, Northbeam Labs",
    avatar: images.avatars.jennifer,
    quote:
      "We moved in with four people and a whiteboard. Two years later we have a floor of our own and I still have not had to think about a broadband contract. The team here anticipates what we need before we ask.",
    rating: 5,
  },
  {
    name: "Marcus Adeyemi",
    role: "Founder, Lumen Studio",
    avatar: images.avatars.marcus,
    quote:
      "The difference is the people. Our best two clients came from conversations at the coffee bar. It feels less like renting a desk and more like joining something.",
    rating: 5,
  },
  {
    name: "Amelia Rossi",
    role: "Head of Product, Verdant Health",
    avatar: images.avatars.amelia,
    quote:
      "Our team is spread across three time zones, so the meeting rooms have to just work. In eighteen months of weekly all-hands the AV has never once let us down.",
    rating: 5,
  },
  {
    name: "Daniel Okafor",
    role: "Independent Consultant",
    avatar: images.avatars.daniel,
    quote:
      "I tried four coworking spaces before this one. It is the only place where I can take a call, run a workshop and get two hours of deep work done without moving buildings.",
    rating: 5,
  },
  {
    name: "Priya Raman",
    role: "COO, Atlas Freight",
    avatar: images.avatars.priya,
    quote:
      "Scaling from six to twenty-eight people took a single conversation. No brokers, no fit-out, no eighteen-month lease negotiation. We just moved upstairs.",
    rating: 5,
  },
];
