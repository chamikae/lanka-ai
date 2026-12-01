import type { Destination } from "@/lib/planner/types";

export const destinations: Destination[] = [
  {
    slug: "sigiriya", name: "Sigiriya", region: "Central Province",
    category: ["culture", "history", "photography"],
    summary: "Ancient royal citadel rising above the central plains.",
    description: "Explore the UNESCO-listed rock fortress, landscaped water gardens and nearby village life.",
    highlights: ["Sigiriya Rock Fortress", "Pidurangala viewpoint", "Water gardens", "Village experiences"],
    image: "https://images.unsplash.com/photo-1588598198321-9735fd5c9e3b?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["January", "February", "March", "July", "August", "September"],
    latitude: 7.9570, longitude: 80.7603
  },
  {
    slug: "ella", name: "Ella", region: "Uva Province",
    category: ["nature", "adventure", "photography"],
    summary: "Misty highlands, tea country and iconic railway scenery.",
    description: "Spend time among tea plantations, mountain viewpoints, waterfalls and scenic train journeys.",
    highlights: ["Nine Arch Bridge", "Little Adam's Peak", "Ella Rock", "Ravana Falls"],
    image: "https://images.unsplash.com/photo-1588598198321-9735fd5c9e3b?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 3, bestMonths: ["January", "February", "March", "June", "July", "August"],
    latitude: 6.8667, longitude: 81.0466
  },
  {
    slug: "yala-national-park", name: "Yala National Park", region: "Southern & Uva Provinces",
    category: ["wildlife", "nature", "photography"],
    summary: "A celebrated wildlife reserve with elephants, birds and leopards.",
    description: "Join a responsible guided safari and discover dry-zone habitats and diverse wildlife.",
    highlights: ["Guided safari", "Birdwatching", "Dry-zone landscapes", "Responsible wildlife viewing"],
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["February", "March", "June", "July", "August", "September"],
    latitude: 6.3725, longitude: 81.5185
  },
  {
    slug: "galle-fort", name: "Galle Fort", region: "Southern Province",
    category: ["culture", "history", "food", "photography"],
    summary: "Colonial-era streets, ocean ramparts and independent cafés.",
    description: "Walk the fort walls, browse galleries and enjoy the historic coastal atmosphere.",
    highlights: ["Fort ramparts", "Lighthouse", "Dutch Reformed Church", "Old town cafés"],
    image: "https://images.unsplash.com/photo-1590123732197-e7079d7c7b1b?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["January", "February", "March", "December"],
    latitude: 6.0260, longitude: 80.2168
  },
  {
    slug: "mirissa", name: "Mirissa", region: "Southern Province",
    category: ["beaches", "food", "wellness"],
    summary: "A relaxed beach town with palm-fringed bays and ocean cafés.",
    description: "Enjoy beach time, coastal walks and seasonal marine excursions with ethical operators.",
    highlights: ["Coconut Tree Hill", "Secret Beach", "Parrot Rock", "Coastal cafés"],
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["December", "January", "February", "March", "April"],
    latitude: 5.9483, longitude: 80.4716
  },
  {
    slug: "kandy", name: "Kandy", region: "Central Province",
    category: ["culture", "history", "food"],
    summary: "A cultural city surrounded by hills and a scenic lake.",
    description: "Visit sacred heritage sites, gardens and traditional craft experiences.",
    highlights: ["Temple of the Tooth", "Kandy Lake", "Peradeniya Gardens", "Cultural performances"],
    image: "https://images.unsplash.com/photo-1586613835341-9f2b8e6d5e9b?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["January", "February", "March", "June", "July", "August"],
    latitude: 7.2906, longitude: 80.6337
  },
  {
    slug: "nuwara-eliya", name: "Nuwara Eliya", region: "Central Province",
    category: ["nature", "photography", "wellness"],
    summary: "Cool-climate tea estates, gardens and mountain scenery.",
    description: "Discover tea heritage, cool-weather walks and the landscapes of Sri Lanka's hill country.",
    highlights: ["Tea factory visit", "Gregory Lake", "Horton Plains day trip", "Colonial-era town"],
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["January", "February", "March", "April", "July", "August"],
    latitude: 6.9497, longitude: 80.7891
  },
  {
    slug: "bentota", name: "Bentota", region: "Southern Province",
    category: ["beaches", "wellness", "food"],
    summary: "Golden beaches and calm lagoon-side escapes.",
    description: "Balance beach relaxation with river experiences and low-key coastal dining.",
    highlights: ["Bentota Beach", "Madu Ganga excursion", "Water sports", "Beachfront dining"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    recommendedDays: 2, bestMonths: ["November", "December", "January", "February", "March", "April"],
    latitude: 6.4210, longitude: 79.9950
  }
];

export function getDestination(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}
