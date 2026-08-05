import {
  Armchair,
  BadgeCheck,
  CalendarClock,
  Clock4,
  DoorOpen,
  Lightbulb,
  Presentation,
  Rocket,
  Users,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { images } from "@/lib/images";

export type Highlight = {
  icon: LucideIcon;
  title: string;
  description: string;
};

/** Four-up strip that sits under the hero. */
export const highlights: Highlight[] = [
  { icon: Armchair, title: "Premium Workspace", description: "Modern & Comfortable" },
  { icon: Wifi, title: "High Speed Wi-Fi", description: "Always Connected" },
  { icon: CalendarClock, title: "Networking Events", description: "Grow Your Network" },
  { icon: Clock4, title: "24/7 Access", description: "Work on Your Time" },
];

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: Lightbulb,
    title: "Work Smarter in Inspiring Spaces",
    description:
      "Whether you're a startup or an enterprise, our tools are here to help you stay ahead.",
  },
  {
    icon: Users,
    title: "Build Connections",
    description:
      "Join a community of like-minded professionals and grow your network.",
  },
  {
    icon: Rocket,
    title: "Boost Productivity",
    description:
      "Access modern amenities and technology designed for focus.",
  },
];

export type AmenityCard = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export const amenityCards: AmenityCard[] = [
  {
    title: "Private Office",
    description: "Focus in a space that's all yours.",
    image: images.privateOffice,
    href: "/services/private-offices",
  },
  {
    title: "Meeting Room",
    description: "Collaborate and create in style.",
    image: images.meetingRoom,
    href: "/services/meeting-rooms",
  },
];

export type Stat = {
  icon: LucideIcon;
  value: string;
  label: string;
};

export const stats: Stat[] = [
  { icon: Users, value: "150+", label: "Happy Members" },
  { icon: DoorOpen, value: "20+", label: "Private Offices" },
  { icon: Presentation, value: "10+", label: "Meeting Rooms" },
  { icon: BadgeCheck, value: "98%", label: "Satisfaction Rate" },
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export const galleryItems: GalleryItem[] = [
  {
    src: images.deskPods,
    alt: "Members working at a long shared desk in the Workvlp open studio",
    caption: "The Open Studio",
  },
  {
    src: images.loungeWide,
    alt: "The Workvlp members lounge with a rug, soft seating and pendant lighting",
    caption: "Members Lounge",
  },
  {
    src: images.library,
    alt: "The wood-panelled quiet library with long shared tables under pendant lights",
    caption: "The Quiet Library",
  },
  {
    src: images.boardroom,
    alt: "The twenty-seat boardroom with a long table and daylight on three sides",
    caption: "Boardroom 01",
  },
  {
    src: images.cafe,
    alt: "The house cafe with wire chairs, marble tables and hanging plants",
    caption: "House Cafe",
  },
  {
    src: images.skyLounge,
    alt: "The top-floor rooftop lounge wrapped in panoramic windows",
    caption: "Rooftop Lounge",
  },
  {
    src: images.phoneBooth,
    alt: "Two members talking inside a glass-walled focus pod off the studio floor",
    caption: "Focus Pods",
  },
  {
    src: images.eventSpace,
    alt: "A community evening in full swing in the Workvlp event hall",
    caption: "Community Nights",
  },
  {
    src: images.reception,
    alt: "The glazed entrance corridor leading to the Workvlp reception",
    caption: "The Entrance",
  },
];
