import {
  Bike,
  Coffee,
  Dog,
  Headphones,
  Leaf,
  Lock,
  Package,
  Printer,
  ShowerHead,
  Sun,
  Utensils,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { images } from "@/lib/images";

export type Amenity = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const amenities: Amenity[] = [
  { icon: Wifi, title: "Gigabit fibre", description: "Wired and wireless, with a members-only VLAN available." },
  { icon: Coffee, title: "Barista coffee", description: "Unlimited, made properly, from 7:30 AM." },
  { icon: Headphones, title: "Call booths", description: "Twelve soundproof booths across four floors." },
  { icon: Printer, title: "Print & scan", description: "Colour printing, scanning and secure shredding." },
  { icon: Lock, title: "Secure storage", description: "Day lockers free, permanent lockers on request." },
  { icon: Package, title: "Parcel handling", description: "Signed for, logged and held for up to fourteen days." },
  { icon: Utensils, title: "House kitchen", description: "Two kitchens, a licensed bar and lunch catering." },
  { icon: ShowerHead, title: "Showers", description: "Towel service for the cycle and run commuters." },
  { icon: Bike, title: "Bike storage", description: "Forty secure indoor racks with repair tools." },
  { icon: Leaf, title: "Two hundred plants", description: "Maintained weekly — they are not decoration." },
  { icon: Sun, title: "Rooftop terrace", description: "Open April to October, and heated in the shoulder months." },
  { icon: Dog, title: "Dog friendly", description: "Well-behaved dogs welcome on the second floor." },
];

export type Floor = {
  level: string;
  name: string;
  description: string;
  image: string;
  features: string[];
};

export const floors: Floor[] = [
  {
    level: "Ground",
    name: "Reception, cafe & event hall",
    description:
      "The front door of the building. A staffed reception, the house cafe, and a 120-capacity hall that turns into an event space most evenings.",
    image: images.reception,
    features: ["Staffed 8:00 AM – 6:00 PM", "House cafe & bar", "120-capacity event hall", "Parcel and mail handling"],
  },
  {
    level: "Level 1",
    name: "The open studio",
    description:
      "Hot desks and dedicated desks under a run of north-facing windows, with acoustic baffles overhead and the quiet library at the far end.",
    image: images.deskPods,
    features: ["68 desks", "Quiet library zone", "Six call booths", "Sit-stand desks available"],
  },
  {
    level: "Level 2",
    name: "Meeting rooms & lounge",
    description:
      "Ten meeting rooms from four-person huddles to the twenty-seat boardroom, wrapped around a lounge that doubles as an informal meeting space.",
    image: images.boardroom,
    features: ["10 meeting rooms", "Hybrid AV in every room", "Members lounge", "Dog friendly"],
  },
  {
    level: "Level 3",
    name: "Private offices",
    description:
      "Twenty lockable suites for teams of two to forty, each with its own storage, branding and the option of a dedicated network segment.",
    image: images.privateOffice,
    features: ["20 private suites", "24/7 keycard access", "In-suite storage", "Optional dedicated VLAN"],
  },
  {
    level: "Level 4",
    name: "The rooftop lounge & terrace",
    description:
      "Panoramic windows, a bar, and a planted terrace beyond them. Where the Thursday supper happens and most of the building's introductions get made.",
    image: images.skyLounge,
    features: ["Seats 60", "Heated terrace pergola", "Outdoor power and Wi-Fi", "Terrace open April – October"],
  },
];
