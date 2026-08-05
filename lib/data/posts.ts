import { images } from "@/lib/images";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Workplace" | "Community" | "Productivity" | "Design";
  date: string;
  readingTime: string;
  image: string;
  author: { name: string; role: string; avatar: string };
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "hybrid-work-actually-works",
    title: "Making hybrid work actually work for small teams",
    excerpt:
      "Three days in, two days out is not a strategy. Here is how the teams in our building decide where the work happens.",
    category: "Workplace",
    date: "2026-07-18",
    readingTime: "6 min read",
    image: images.collaboration,
    author: {
      name: "Elena Marchetti",
      role: "Founder & Managing Director",
      avatar: images.avatars.amelia,
    },
    body: [
      {
        paragraphs: [
          "Most hybrid policies fail for the same reason: they schedule attendance instead of scheduling work. A team told to appear on Tuesdays and Thursdays will dutifully appear, put on headphones, and take the same video calls they would have taken at home.",
          "The teams that get it right start from the opposite end. They ask what kinds of work genuinely improve when people share a room, then build the week around those moments.",
        ],
      },
      {
        heading: "Anchor the week around collaboration, not attendance",
        paragraphs: [
          "Northbeam Labs, who took a suite on our third floor two years ago, run what they call a wide day. Every Wednesday the entire team is in, and the day is deliberately stacked with the work that benefits from a room: roadmap reviews, design critique, onboarding, and the messy conversations that never quite happen over Slack.",
          "Everything else — writing, coding, analysis — is protected. Nobody schedules a meeting on a Monday. It sounds rigid until you notice the team ships more than it did when everyone was in five days a week.",
        ],
      },
      {
        heading: "Give remote days a real home",
        paragraphs: [
          "The second failure mode is treating the home office as a given. Not everyone has a quiet room and a decent chair, and productivity quietly collapses for the people who do not.",
          "A flexible desk membership costs less than most companies spend on unused square footage, and it means the person working from a shared flat has somewhere to go that is not a coffee shop.",
        ],
      },
      {
        heading: "Measure output, then stop measuring presence",
        paragraphs: [
          "If you have clear outcomes, you do not need a badge-swipe report. If you do not have clear outcomes, no attendance policy will save you.",
          "The managers who have made the transition well all say a version of the same thing: hybrid did not create their management problems, it simply made them impossible to ignore.",
        ],
      },
    ],
  },
  {
    slug: "designing-for-deep-focus",
    title: "Designing a shared space that still allows deep focus",
    excerpt:
      "Open plan gets a bad name because it is usually done badly. Acoustics, sightlines and zoning change everything.",
    category: "Design",
    date: "2026-06-29",
    readingTime: "5 min read",
    image: images.library,
    author: {
      name: "Hana Bergström",
      role: "Design & Fit-out Lead",
      avatar: images.avatars.priya,
    },
    body: [
      {
        paragraphs: [
          "The research against open plan offices is real, but it measures a particular kind of open plan: long rows of identical desks under flat fluorescent light with nothing to absorb sound.",
          "Change three variables and the results change with them.",
        ],
      },
      {
        heading: "Acoustics do most of the work",
        paragraphs: [
          "Noise is not the problem — intelligible speech is. A room at 50 decibels of undifferentiated hum is easier to concentrate in than a silent room punctuated by one audible phone call.",
          "We use felt baffles overhead, heavy curtains at the window line, planting as a soft diffuser and a low background of ventilation noise. The measured level barely moves. The perceived distraction drops enormously.",
        ],
      },
      {
        heading: "Zone by behaviour, not by department",
        paragraphs: [
          "Our studio has four zones: the library, where conversation is not permitted; the studio floor, where quiet talk is fine; the lounge, where calls and collaboration happen; and the booths, for anything private.",
          "Members self-select constantly through the day. The zoning is only successful because moving between zones takes fifteen seconds and requires no permission.",
        ],
      },
      {
        heading: "Light people, not surfaces",
        paragraphs: [
          "Ceiling grids light the floor. Task lamps light the work. Warm, layered, dimmable lighting at desk level makes a 6:00 PM session feel civilised rather than clinical.",
        ],
      },
    ],
  },
  {
    slug: "community-that-compounds",
    title: "What makes a coworking community compound",
    excerpt:
      "Free beer on a Thursday is not community. The spaces where members genuinely help each other do a few specific things.",
    category: "Community",
    date: "2026-06-11",
    readingTime: "7 min read",
    image: images.eventSpace,
    author: {
      name: "Samuel Okonjo",
      role: "Head of Community",
      avatar: images.avatars.marcus,
    },
    body: [
      {
        paragraphs: [
          "Ask a hundred coworking operators what they sell and most will say community. Ask their members and a good number will describe a nice room with fast Wi-Fi.",
          "The gap between those two answers is where the actual work lives.",
        ],
      },
      {
        heading: "Introductions beat events",
        paragraphs: [
          "A well-made introduction between two members who need each other is worth more than a month of programming. It takes knowing what people are working on, which takes actually talking to them.",
          "We keep a simple record of what every member is trying to do this quarter, and we revisit it. Most of our best member-to-member work has come from that list rather than from an event.",
        ],
      },
      {
        heading: "Repetition creates familiarity",
        paragraphs: [
          "Community forms through low-stakes repeated contact, not big occasions. The Friday morning coffee cart does more for our floor than the annual party.",
        ],
      },
      {
        heading: "Curate the entry, not the exit",
        paragraphs: [
          "Every member is someone every other member has to work alongside. Spending twenty minutes on a tour understanding what someone needs — and occasionally saying that we are not the right fit — protects the room far better than any set of house rules.",
        ],
      },
    ],
  },
  {
    slug: "meeting-rooms-that-earn-their-keep",
    title: "Meeting rooms that earn their keep",
    excerpt:
      "Most meeting rooms are booked twice as often as they are used. A few small operational changes fix the utilisation problem.",
    category: "Productivity",
    date: "2026-05-24",
    readingTime: "4 min read",
    image: images.skyLounge,
    author: {
      name: "Owen Whitfield",
      role: "Member Operations",
      avatar: images.avatars.tom,
    },
    body: [
      {
        paragraphs: [
          "When we audited a typical week last year, 41% of booked room-hours went unused. Members block time defensively, plans change, and nobody thinks to release the slot.",
        ],
      },
      {
        heading: "Auto-release unclaimed bookings",
        paragraphs: [
          "A room that has not been checked into within ten minutes returns to the pool and the member is notified. Reclaimed hours went from zero to roughly six a day almost immediately.",
        ],
      },
      {
        heading: "Right-size the inventory",
        paragraphs: [
          "Two-thirds of bookings were for four people or fewer, yet most of our rooms seated eight. Converting two large rooms into four huddle spaces raised total capacity and cut the average wait for a room to under an hour.",
        ],
      },
      {
        heading: "Make the default thirty minutes",
        paragraphs: [
          "Booking systems default to an hour because calendars do. Changing the default halved the average booking length with no measurable complaint.",
        ],
      },
    ],
  },
  {
    slug: "when-to-leave-the-lease-behind",
    title: "When it makes sense to leave a conventional lease behind",
    excerpt:
      "A five-year lease is a bet on your headcount five years out. Here is the arithmetic teams should run first.",
    category: "Workplace",
    date: "2026-05-02",
    readingTime: "8 min read",
    image: images.studio,
    author: {
      name: "Elena Marchetti",
      role: "Founder & Managing Director",
      avatar: images.avatars.amelia,
    },
    body: [
      {
        paragraphs: [
          "Conventional space is cheaper per square foot. That is the whole argument for it, and on a spreadsheet at full occupancy it is a good one.",
          "The trouble is that almost nobody runs at full occupancy for five straight years.",
        ],
      },
      {
        heading: "Count the total cost, not the rent",
        paragraphs: [
          "Rent is roughly 60% of what an office actually costs. Fit-out, furniture, utilities, internet, cleaning, insurance, reception, repairs and the management time to coordinate all of it make up the rest.",
          "When teams compare like for like, the gap between a serviced desk and a conventional lease narrows to something much smaller than the headline figure suggests.",
        ],
      },
      {
        heading: "Price the option value",
        paragraphs: [
          "A flexible agreement is an option on your own uncertainty. If there is a realistic chance you double or halve in eighteen months, that option is worth a great deal.",
          "Teams with predictable, slow growth and a stable headcount above about forty usually do better on a conventional lease. Almost everyone else does not.",
        ],
      },
      {
        heading: "Do not forget the exit",
        paragraphs: [
          "Dilapidations at the end of a lease routinely run to tens of thousands. It is the line item most first-time tenants forget entirely, and it lands at the worst possible moment.",
        ],
      },
    ],
  },
  {
    slug: "wellbeing-is-an-operations-problem",
    title: "Workplace wellbeing is an operations problem",
    excerpt:
      "Air quality, daylight and the walk to the kettle affect how people feel at 4:00 PM far more than a wellbeing app.",
    category: "Productivity",
    date: "2026-04-14",
    readingTime: "5 min read",
    image: images.cafe,
    author: {
      name: "Hana Bergström",
      role: "Design & Fit-out Lead",
      avatar: images.avatars.priya,
    },
    body: [
      {
        paragraphs: [
          "Wellbeing initiatives tend to arrive as programmes: a meditation subscription, a lunchtime seminar, a fruit bowl. They are pleasant and they change very little.",
          "The variables that measurably affect how people feel through a working day are almost all operational.",
        ],
      },
      {
        heading: "Carbon dioxide is the quiet one",
        paragraphs: [
          "Above roughly 1,000 parts per million, decision-making measurably degrades. A full meeting room with the door shut passes that inside twenty minutes.",
          "We monitor every room and the ventilation responds automatically. It is the least visible thing we spend money on and probably the most valuable.",
        ],
      },
      {
        heading: "Daylight, then task light",
        paragraphs: [
          "Desks within about six metres of a window report noticeably better afternoons. Where that is not possible, warm task lighting with individual control is the next best thing.",
        ],
      },
      {
        heading: "Build in the walk",
        paragraphs: [
          "Putting the coffee, the printer and the restrooms away from the desks is not an inefficiency. It is the only reliable way to get people out of a chair every hour.",
        ],
      },
    ],
  },
];

export const postCategories = ["All", "Workplace", "Community", "Productivity", "Design"] as const;

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
