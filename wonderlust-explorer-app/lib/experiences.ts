import {
  EXPERIENCE_CATEGORIES,
  type Experience,
  type ExperienceCategory,
} from "@/types/experience";

type DestinationSeed = {
  city: string;
  country: string;
  keyword: string;
};

const destinations: DestinationSeed[] = [
  { city: "Bangkok", country: "Thailand", keyword: "street-food" },
  { city: "Lisbon", country: "Portugal", keyword: "coastal-culture" },
  { city: "Dubrovnik", country: "Croatia", keyword: "adriatic-sailing" },
  { city: "Kyoto", country: "Japan", keyword: "tea-temples" },
  { city: "Cape Town", country: "South Africa", keyword: "coastal-hikes" },
  { city: "Marrakech", country: "Morocco", keyword: "market-medina" },
  { city: "Reykjavik", country: "Iceland", keyword: "northern-wonders" },
  { city: "Cusco", country: "Peru", keyword: "andes-trails" },
  { city: "Queenstown", country: "New Zealand", keyword: "alpine-adventure" },
  { city: "Santorini", country: "Greece", keyword: "island-sunsets" },
  { city: "Seoul", country: "South Korea", keyword: "city-flavors" },
  { city: "Tulum", country: "Mexico", keyword: "beach-wellness" },
  { city: "Rome", country: "Italy", keyword: "historic-streets" },
  { city: "Nairobi", country: "Kenya", keyword: "safari-plains" },
  { city: "Vancouver", country: "Canada", keyword: "mountain-waterfront" },
  { city: "Istanbul", country: "Turkey", keyword: "bazaar-bosphorus" },
  { city: "Bali", country: "Indonesia", keyword: "rice-terraces" },
  { city: "Zermatt", country: "Switzerland", keyword: "alpine-vistas" },
  { city: "Amalfi", country: "Italy", keyword: "coastal-roads" },
  { city: "Hanoi", country: "Vietnam", keyword: "old-quarter" },
];

const titleStarts = [
  "Hidden",
  "Sunrise",
  "Signature",
  "Immersive",
  "Guided",
  "Slow-Travel",
  "Weekend",
  "Local",
  "Scenic",
  "Epic",
];

const titleEnds = [
  "Experience",
  "Discovery",
  "Journey",
  "Trail",
  "Escape",
  "Adventure",
  "Workshop",
  "Getaway",
  "Retreat",
  "Expedition",
];

const durationPool = [
  "3 hours",
  "Half day",
  "1 day",
  "2 days",
  "3 days",
  "5 days",
];

const categoryPriceBase: Record<ExperienceCategory, number> = {
  Adventure: 120,
  Culture: 75,
  Food: 65,
  Wellness: 95,
  Nature: 85,
};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) => {
  const id = index + 1;
  const category = EXPERIENCE_CATEGORIES[index % EXPERIENCE_CATEGORIES.length];
  const destination = destinations[index % destinations.length];
  const destinationLabel = `${destination.city}, ${destination.country}`;
  const title = `${titleStarts[index % titleStarts.length]} ${destination.city} ${titleEnds[(index * 3) % titleEnds.length]}`;
  const duration = durationPool[index % durationPool.length];
  const rating = Number((3.8 + ((index * 7) % 13) / 10).toFixed(1));
  const price = categoryPriceBase[category] + ((index * 11) % 90);
  const imageSeed = `${slugify(destination.keyword)}-${slugify(category)}-${id}`;

  return {
    id,
    title,
    description:
      `Explore ${destination.city} through a curated ${category.toLowerCase()} itinerary featuring local guides, authentic stops, and practical travel tips for a smooth experience.`,
    category,
    destination: destinationLabel,
    price,
    rating,
    duration,
    imageUrl: `https://picsum.photos/seed/${imageSeed}/960/640`,
  };
});

export const destinationOptions = Array.from(
  new Set(experiences.map((experience) => experience.destination))
).sort((a, b) => a.localeCompare(b));
