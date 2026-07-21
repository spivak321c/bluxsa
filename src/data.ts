import { Suite, Amenity, Testimonial } from "./types";

export const SUITES: Suite[] = [
  {
    id: "deluxe-room",
    name: "The Sand & Oak Deluxe Room",
    description: "An elegant, light-filled sanctuary featuring hand-carved local oak paneling, sand-taupe Belgian linens, and a private terrace.",
    price: 195000, // Naira
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200",
    size: "48 m²",
    bed: "King Bed",
    view: "Manicured Gardens",
    features: ["Bespoke Butler Service", "Private Balcony", "Premium Mini-Bar", "Walk-in Rain Shower"],
    rating: 4.9,
    detailedDescription: "Inspired by the warm desert sands and rich timbers of Nigeria's natural landscape, the Sand & Oak Deluxe Room features elegant custom paneling and a light, relaxing palette. Framed by expansive windows, the room includes a signature king bed, a curated selection of books by African authors, and a private terrace overlooking our lush boutique gardens. An eye-safe, warm lighting scheme elevates the cozy nocturnal ambience."
  },
  {
    id: "executive-suite",
    name: "The Emerald Executive Suite",
    description: "Our signature luxury suite, characterized by plush emerald velvet finishes, custom high ceilings, and curated contemporary Nigerian portraiture.",
    price: 380000,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200",
    size: "72 m²",
    bed: "California King",
    view: "City Skyline",
    features: ["Bespoke Butler Service", "Separate Lounge Area", "Emerald Velvet Daybed", "Soaking Marble Tub"],
    rating: 5.0,
    detailedDescription: "Directly capturing the spirit of modern African majesty, the Emerald Executive Suite offers a magnificent, separate lounge area adorned with custom emerald velvet lounge chairs, snake plants, and a stunning collection of contemporary Nigerian oil paintings. Guests enjoy high ceilings with warm recessed lighting, a marble bathroom complete with a deep-soaking free-standing tub, and dedicated 24-hour private butler service."
  },
  {
    id: "bluxton-penthouse",
    name: "The Obsidian Royal Penthouse",
    description: "The ultimate peak of quiet luxury. A full-floor penthouse featuring dark-trimmed high ceilings, marble floors, and 360° panoramic views.",
    price: 850000,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200",
    size: "150 m²",
    bed: "Presidential Bed",
    view: "Panoramic 360° City View",
    features: ["24/7 Dedicated Butler", "Private Infinity Plunge Pool", "Exclusive In-Suite Dining", "Private Elevator Access"],
    rating: 5.0,
    detailedDescription: "Occupying the highest peak of Bluxton Hill, the Obsidian Royal Penthouse offers unmatched security, complete privacy, and unparalleled panoramic city views. Designed with Obsidian finishes, bronze trim, and rare white marble flooring, it features a grand living room, a private study, a master bedroom with premium silk-blend drapery, and a private outdoor infinity plunge pool suspended over the city. Fully equipped for high-net-worth individuals and international dignitaries."
  }
];

export const AMENITIES: Amenity[] = [
  {
    id: "dining-obsidian",
    name: "The Obsidian Lounge & Restaurant",
    tagline: "Contemporary African Fusion Fine Dining",
    description: "A moody, sophisticated space featuring dark basalt rock, gold trim, and a menu merging contemporary culinary arts with Nigerian heritage.",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800",
    hours: "12:00 PM – 11:00 PM",
    location: "Main Ground Pavilion",
    highlights: ["Wood-fired Jollof Reduction", "Aged Tomahawk with Suya Rub", "Exquisite Wine Cellar Selection", "Private Dining Chambers"],
    highlights_description: "Each dish is crafted under the vision of our Michelin-experienced executive chef, celebrating local spices and organic ingredients in a visually striking layout."
  },
  {
    id: "pool-azure",
    name: "The Azure Infinity Pool & Canopy Bar",
    tagline: "Serene Sunset Escapes",
    description: "An architectural marvel suspended at canopy height, featuring heated water, ivory sunbeds, and custom-crafted botanical mocktails and cocktails.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800",
    hours: "7:00 AM – 9:00 PM",
    location: "Level 4 Canopy Deck",
    highlights: ["Tempered Water", "Lemongrass-infused Chapman", "Floating Champagne Service", "Panoramic Golden Hour Vistas"],
    highlights_description: "Relax suspended above the trees while taking in a majestic African sunset, with soft jazz echoing through our custom state-of-the-art spatial audio system."
  },
  {
    id: "spa-sanctuary",
    name: "The Sanctuary Wellness Spa",
    tagline: "Bespoke Holistic Rejuvenation",
    description: "A silent oasis of stone, light, and steam, delivering treatments derived from traditional Nigerian botanicals and premium luxury skin science.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800",
    hours: "8:00 AM – 10:00 PM",
    location: "Garden Wing - Level B1",
    highlights: ["Shea-Butter & Local Cocoa Scrub", "Basalt Stone Deep Massage", "Hyperbaric Oxygen Chamber", "Private Steam Hammam"],
    highlights_description: "Realign your spirit in a complete noise-isolated environment, where every scent is carefully curated with local eucalyptus and cold-pressed Nigerian coconut extract."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    author: "Alero Adeleke",
    role: "Editorial Director, Condé Nast",
    text: "An absolute masterclass in African boutique luxury. The bespoke butler service anticipated my needs before I even formulated them, and the contemporary Nigerian art collection is worthy of a museum. It's a sanctuary of pure, quiet opulence.",
    rating: 5,
    location: "London / Lagos"
  },
  {
    id: "testimonial-2",
    author: "Marcus Vance",
    role: "Managing Partner, Vance Capital",
    text: "Sensational architecture with stunning attention to detail. The Obsidian Lounge served the most sublime fusion culinary experience I've had anywhere in the world. Bluxton Hill is my only home now when visiting West Africa.",
    rating: 5,
    location: "New York"
  },
  {
    id: "testimonial-3",
    author: "Dr. Chioma Nwachukwu",
    role: "Founder, Zenith Medical Group",
    text: "Secluded, incredibly secure, and completely serene. The Emerald Executive Suite's velvet touches and private sunset terrace provided the ultimate sanctuary. It is a world-class masterpiece right in the heart of Nigeria.",
    rating: 5,
    location: "Abuja"
  }
];

export const EXPERIENCE_IMAGES = {
  facade: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800",
  art: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800",
  butler: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800"
};
