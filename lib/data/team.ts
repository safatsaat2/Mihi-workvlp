import { images } from "@/lib/images";

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    name: "Elena Marchetti",
    role: "Founder & Managing Director",
    bio: "Spent a decade in commercial real estate before deciding that offices should feel like somewhere you actually want to be.",
    image: images.team.elena,
  },
  {
    name: "Samuel Okonjo",
    role: "Head of Community",
    bio: "Knows every member by name and runs the events calendar that turns neighbours into collaborators.",
    image: images.team.samuel,
  },
  {
    name: "Hana Bergström",
    role: "Design & Fit-out Lead",
    bio: "Responsible for the light, the acoustics and the two hundred plants that keep the studio breathing.",
    image: images.team.hana,
  },
  {
    name: "Owen Whitfield",
    role: "Member Operations",
    bio: "Makes sure the coffee is stocked, the Wi-Fi is fast and your parcel is waiting the moment it lands.",
    image: images.team.owen,
  },
];

export const values = [
  {
    title: "Hospitality first",
    description:
      "We treat members like guests in a good hotel, not tenants in a building. Small courtesies compound.",
  },
  {
    title: "Design that works",
    description:
      "Beautiful is not enough. Every chair, light and wall is chosen because it makes a long working day easier.",
  },
  {
    title: "Community over occupancy",
    description:
      "A full floor of strangers is a failure. We curate members who have something to offer each other.",
  },
  {
    title: "Honest pricing",
    description:
      "One number, everything included. No service charges appearing three months into your membership.",
  },
];

export const milestones = [
  { year: "2016", title: "One floor, forty desks", description: "Workvlp opens on Fillmore Street with a handful of freelancers and a very loud espresso machine." },
  { year: "2018", title: "The private office wing", description: "Demand from growing teams leads to twenty lockable suites across the third floor." },
  { year: "2021", title: "Hybrid, properly", description: "Every meeting room is rebuilt for hybrid work with ceiling mics and 4K displays." },
  { year: "2023", title: "The rooftop opens", description: "A terrace, a bar and an event hall turn the building into an evening destination." },
  { year: "2026", title: "150+ members strong", description: "Four floors, ten meeting rooms and a community that fills every seat at the monthly supper." },
];
