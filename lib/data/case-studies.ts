import { images } from "@/lib/images";

export type CaseStudy = {
  slug: string;
  company: string;
  industry: string;
  headline: string;
  summary: string;
  image: string;
  year: string;
  teamSize: string;
  plan: string;
  results: { value: string; label: string }[];
  challenge: string[];
  approach: string[];
  outcome: string[];
  quote: { text: string; name: string; role: string; avatar: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "northbeam-labs",
    company: "Northbeam Labs",
    industry: "Climate technology",
    headline: "From four desks to a thirty-person floor in two years",
    summary:
      "A climate analytics startup that outgrew three offices in eighteen months — and never had to sign a lease to do it.",
    image: images.celebrate,
    year: "2024 – 2026",
    teamSize: "4 → 30 people",
    plan: "Private Office",
    results: [
      { value: "7×", label: "Headcount growth" },
      { value: "0", label: "Office moves outside the building" },
      { value: "$310k", label: "Avoided fit-out spend" },
      { value: "11 days", label: "Average time to add a desk" },
    ],
    challenge: [
      "Northbeam raised a seed round with a four-person team and a hiring plan that would take them past twenty-five within a year. Every conventional option they looked at required committing to space they would either outgrow or rattle around in.",
      "Their engineering work also demanded a private network segment and somewhere genuinely quiet for long modelling sessions — neither of which most flexible spaces could offer at the time.",
    ],
    approach: [
      "We started them in a six-desk suite on the second floor with a dedicated VLAN, then mapped a growth path through three progressively larger suites before they would need the full floor.",
      "Each move was scheduled around their hiring forecast rather than a renewal date, and our fit-out team handled the physical relocation over a weekend so no working day was lost.",
      "As the team crossed twenty people we added a permanently reserved standing meeting room for their daily engineering sync, which removed the booking friction that had started to cost them time.",
    ],
    outcome: [
      "Northbeam now occupies the whole of the third floor with a private kitchen and two dedicated rooms. Their operations lead estimates the arrangement saved somewhere north of three hundred thousand dollars in fit-out and broker costs.",
      "More importantly, hiring was never gated on desk availability. In two years the average time between a signed offer and a working desk was eleven days.",
    ],
    quote: {
      text: "We moved in with four people and a whiteboard. Two years later we have a floor of our own and I still have not had to think about a broadband contract.",
      name: "Jennifer Lee",
      role: "Marketing Director, Northbeam Labs",
      avatar: images.avatars.jennifer,
    },
  },
  {
    slug: "lumen-studio",
    company: "Lumen Studio",
    industry: "Brand & design",
    headline: "A design agency that traded its lease for a community",
    summary:
      "Eight designers left a converted warehouse on the other side of town and found their next two anchor clients in the coffee queue.",
    image: images.workshop,
    year: "2023 – present",
    teamSize: "8 people",
    plan: "Private Office + Event Space",
    results: [
      { value: "2", label: "Anchor clients met on site" },
      { value: "38%", label: "Reduction in total occupancy cost" },
      { value: "6", label: "Workshops hosted in the event hall" },
      { value: "4.9", label: "Team workplace satisfaction score" },
    ],
    challenge: [
      "Lumen had a beautiful warehouse studio and almost no visitors. New business relied entirely on referral and cold outreach, and the isolation was starting to show in the work.",
      "The lease also carried a dilapidations liability that made every conversation about moving feel expensive.",
    ],
    approach: [
      "We placed them in a ten-desk suite with a glass frontage onto the main studio floor, deliberately visible rather than tucked away.",
      "Their creative director now runs a quarterly critique night in the event hall, open to all members, which doubles as the most effective new-business channel they have.",
      "Client presentations moved into the boardroom, which meant they could invite people to a space they were proud of without maintaining one themselves.",
    ],
    outcome: [
      "Two of Lumen's four largest current clients were members of the building before they were clients. Total occupancy cost fell by more than a third against their previous lease once utilities, cleaning and insurance were counted.",
    ],
    quote: {
      text: "The difference is the people. Our best two clients came from conversations at the coffee bar. It feels less like renting a desk and more like joining something.",
      name: "Marcus Adeyemi",
      role: "Founder, Lumen Studio",
      avatar: images.avatars.marcus,
    },
  },
  {
    slug: "verdant-health",
    company: "Verdant Health",
    industry: "Digital health",
    headline: "A hybrid headquarters for a team spread across three time zones",
    summary:
      "Verdant needed somewhere for a distributed team to land, meet clients and run a flawless weekly all-hands.",
    image: images.boardroom,
    year: "2025 – present",
    teamSize: "22 people (14 remote)",
    plan: "Dedicated Desks + Meeting Rooms",
    results: [
      { value: "78", label: "All-hands run without an AV failure" },
      { value: "3", label: "Time zones supported" },
      { value: "62%", label: "Desk utilisation, up from 24%" },
      { value: "$0", label: "Spent on AV equipment" },
    ],
    challenge: [
      "Only eight of Verdant's twenty-two people were local. A conventional office sat empty four days a week while the company paid for every square foot of it.",
      "Their weekly all-hands was the one moment the whole company came together, and it was regularly derailed by unreliable conference equipment.",
    ],
    approach: [
      "We converted their footprint into eight dedicated desks plus a generous pool of meeting room credit, so they pay for the room only on the days they use it.",
      "The boardroom was configured as their standing Thursday all-hands slot, with our front desk running a sound and screen check before every session.",
      "Visiting remote staff receive guest passes automatically through the member app, which removed a recurring administrative chore for their office manager.",
    ],
    outcome: [
      "Desk utilisation went from around a quarter to nearly two-thirds, and the company has not bought a single piece of conferencing hardware since moving in.",
      "Seventy-eight consecutive all-hands have run without a technical failure — a statistic their COO tracks personally.",
    ],
    quote: {
      text: "Our team is spread across three time zones, so the meeting rooms have to just work. In eighteen months of weekly all-hands the AV has never once let us down.",
      name: "Amelia Rossi",
      role: "Head of Product, Verdant Health",
      avatar: images.avatars.amelia,
    },
  },
  {
    slug: "atlas-freight",
    company: "Atlas Freight",
    industry: "Logistics",
    headline: "Scaling from six to twenty-eight people without a broker",
    summary:
      "A logistics operator that needed to grow fast, quietly, and without a single conversation about square footage.",
    image: images.eventHall,
    year: "2024 – present",
    teamSize: "6 → 28 people",
    plan: "Private Office",
    results: [
      { value: "4.6×", label: "Headcount growth" },
      { value: "1", label: "Conversation required to expand" },
      { value: "24/7", label: "Operations coverage" },
      { value: "9 mths", label: "Time from first desk to full suite" },
    ],
    challenge: [
      "Atlas runs a round-the-clock operations desk, so the building had to support overnight shifts without feeling like an empty warehouse at 3:00 AM.",
      "Growth was fast but unpredictable, tied to contract wins that were rarely confirmed more than a month ahead.",
    ],
    approach: [
      "A corner suite with 24/7 access and its own break area gave the overnight team somewhere civilised to work, with security and cleaning aligned to their shift pattern.",
      "We held an adjacent suite as an expansion option, releasing it in stages as contracts were signed rather than requiring a single commitment up front.",
    ],
    outcome: [
      "Atlas reached twenty-eight people in nine months and never once paused hiring for want of a desk. Their COO describes the expansion process as one conversation and a keycard order.",
    ],
    quote: {
      text: "Scaling from six to twenty-eight people took a single conversation. No brokers, no fit-out, no eighteen-month lease negotiation. We just moved upstairs.",
      name: "Priya Raman",
      role: "COO, Atlas Freight",
      avatar: images.avatars.priya,
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
