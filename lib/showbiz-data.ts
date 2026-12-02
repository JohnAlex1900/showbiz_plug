import type { MarketCode } from "@/lib/markets"

export type Category =
  | "All services"
  | "Tents & Audio"
  | "MCs"
  | "PAs"
  | "Vans"
  | "DJs"
  | "OBs"
  | "Chefs";

export type Provider = {
  id: string;
  countryCode: MarketCode;
  name: string;
  category: Exclude<Category, "All services">;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  unit: string;
  tags: string[];
  image: string;
  accent: string;
  available: boolean;
  verified: boolean;
  bio: string;
};

export const categories: Category[] = [
  "All services",
  "Tents & Audio",
  "MCs",
  "PAs",
  "Vans",
  "DJs",
  "OBs",
  "Chefs",
];

export const providers: Provider[] = [
  {
    id: "1",
    countryCode: "KE",
    name: "Golden Hour Events",
    category: "Tents & Audio",
    location: "Westlands, Nairobi",
    rating: 4.9,
    reviews: 128,
    price: 85000,
    unit: "event",
    tags: ["Dome tents", "Line array", "Stage lighting"],
    image: "photo-1695393386569-cf141ff2c552",
    accent: "amber",
    available: true,
    verified: true,
    bio: "Full-scale event production with elegant marquees, crystal-clear sound and lighting that transforms any venue.",
  },
  {
    id: "2",
    countryCode: "KE",
    name: "MC Kendi Mwangi",
    category: "MCs",
    location: "Kilimani, Nairobi",
    rating: 5.0,
    reviews: 86,
    price: 35000,
    unit: "event",
    tags: ["Corporate", "Weddings", "Bilingual"],
    image: "photo-1772127822525-7eda37383b9f",
    accent: "rose",
    available: true,
    verified: true,
    bio: "A warm, polished host who brings corporate galas and celebrations to life in English and Kiswahili.",
  },
  {
    id: "3",
    countryCode: "KE",
    name: "Nia Event Concierge",
    category: "PAs",
    location: "Karen, Nairobi",
    rating: 4.8,
    reviews: 54,
    price: 22000,
    unit: "day",
    tags: ["Guest protocol", "Run of show", "VIP care"],
    image: "photo-1780682568331-2bc7318210ce",
    accent: "violet",
    available: true,
    verified: true,
    bio: "Calm, detail-led event coordination and protocol support for seamless guest experiences.",
  },
  {
    id: "4",
    countryCode: "KE",
    name: "The Executive Fleet",
    category: "Vans",
    location: "Nairobi CBD",
    rating: 4.9,
    reviews: 92,
    price: 18000,
    unit: "day",
    tags: ["VIP vans", "Crew transfer", "Airport pickup"],
    image: "photo-1688054005456-466170816196",
    accent: "blue",
    available: true,
    verified: true,
    bio: "Comfortable executive transport and dependable crew logistics, with professional drivers.",
  },
  {
    id: "5",
    countryCode: "KE",
    name: "DJ Mellow",
    category: "DJs",
    location: "Lavington, Nairobi",
    rating: 4.9,
    reviews: 113,
    price: 28000,
    unit: "event",
    tags: ["Afrobeats", "Amapiano", "Corporate"],
    image: "photo-1594623930572-300a3011d9ae",
    accent: "pink",
    available: true,
    verified: true,
    bio: "Feel-good sets across Afrobeats, Amapiano and global favourites. Sound and decks available.",
  },
  {
    id: "6",
    countryCode: "KE",
    name: "Frame by Frame OB",
    category: "OBs",
    location: "Nairobi",
    rating: 4.8,
    reviews: 47,
    price: 95000,
    unit: "event",
    tags: ["4-camera", "Live streaming", "LED wall"],
    image: "photo-1615014672571-461f4f80db5a",
    accent: "cyan",
    available: false,
    verified: true,
    bio: "Broadcast-ready multi-camera production for conferences, concerts and hybrid events.",
  },
  {
    id: "7",
    countryCode: "KE",
    name: "Saffron & Smoke",
    category: "Chefs",
    location: "Loresho, Nairobi",
    rating: 4.9,
    reviews: 76,
    price: 2400,
    unit: "person",
    tags: ["Live grill", "Swahili fusion", "Buffet"],
    image: "photo-1681270496598-13c5365730c8",
    accent: "orange",
    available: true,
    verified: true,
    bio: "A thoughtful menu of locally sourced ingredients, Swahili flavours and live-fire theatre.",
  },
  {
    id: "8",
    countryCode: "KE",
    name: "Coastline Celebrations",
    category: "Tents & Audio",
    location: "Nyali, Mombasa",
    rating: 4.8,
    reviews: 63,
    price: 68000,
    unit: "event",
    tags: ["Beach setups", "PA system", "Ambient light"],
    image: "photo-1510511233900-1982d92bd835",
    accent: "teal",
    available: true,
    verified: true,
    bio: "Beautiful coastal event setups, tailored for beach celebrations, resorts and private dinners.",
  },
  {
    id: "9",
    countryCode: "KE",
    name: "DJ Kito",
    category: "DJs",
    location: "Kisumu",
    rating: 4.7,
    reviews: 39,
    price: 22000,
    unit: "event",
    tags: ["Gengetone", "Afrobeats", "Sound"],
    image: "photo-1594623930572-300a3011d9ae",
    accent: "lime",
    available: true,
    verified: true,
    bio: "High-energy East African and global sounds for parties that keep the dance floor moving.",
  },
];

export const formatKes = (amount: number) =>
  `KES ${amount.toLocaleString("en-KE")}`;
