export interface DestinationInfo {
  imageUrl: string;
  label: string;
}

const destinationMap: Record<string, DestinationInfo> = {
  paris: {
    imageUrl:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&auto=format&fit=crop&q=80",
    label: "France",
  },
  tokyo: {
    imageUrl:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&auto=format&fit=crop&q=80",
    label: "Japan",
  },
  kyoto: {
    imageUrl:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&auto=format&fit=crop&q=80",
    label: "Japan",
  },
  osaka: {
    imageUrl:
      "https://images.unsplash.com/photo-1589452271712-64b8a66c7b71?w=1600&auto=format&fit=crop&q=80",
    label: "Japan",
  },
  bali: {
    imageUrl:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&auto=format&fit=crop&q=80",
    label: "Indonesia",
  },
  "new york": {
    imageUrl:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1600&auto=format&fit=crop&q=80",
    label: "United States",
  },
  nyc: {
    imageUrl:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1600&auto=format&fit=crop&q=80",
    label: "United States",
  },
  rome: {
    imageUrl:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1600&auto=format&fit=crop&q=80",
    label: "Italy",
  },
  barcelona: {
    imageUrl:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1600&auto=format&fit=crop&q=80",
    label: "Spain",
  },
  london: {
    imageUrl:
      "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1600&auto=format&fit=crop&q=80",
    label: "United Kingdom",
  },
  sydney: {
    imageUrl:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1600&auto=format&fit=crop&q=80",
    label: "Australia",
  },
  amsterdam: {
    imageUrl:
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1600&auto=format&fit=crop&q=80",
    label: "Netherlands",
  },
  istanbul: {
    imageUrl:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1600&auto=format&fit=crop&q=80",
    label: "Turkey",
  },
  dubai: {
    imageUrl:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&auto=format&fit=crop&q=80",
    label: "UAE",
  },
  bangkok: {
    imageUrl:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1600&auto=format&fit=crop&q=80",
    label: "Thailand",
  },
  lisbon: {
    imageUrl:
      "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=1600&auto=format&fit=crop&q=80",
    label: "Portugal",
  },
  prague: {
    imageUrl:
      "https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=1600&auto=format&fit=crop&q=80",
    label: "Czech Republic",
  },
  vienna: {
    imageUrl:
      "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=1600&auto=format&fit=crop&q=80",
    label: "Austria",
  },
  athens: {
    imageUrl:
      "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1600&auto=format&fit=crop&q=80",
    label: "Greece",
  },
  santorini: {
    imageUrl:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1600&auto=format&fit=crop&q=80",
    label: "Greece",
  },
  singapore: {
    imageUrl:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1600&auto=format&fit=crop&q=80",
    label: "Singapore",
  },
  "hong kong": {
    imageUrl:
      "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=1600&auto=format&fit=crop&q=80",
    label: "Hong Kong SAR",
  },
  mexico: {
    imageUrl:
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=1600&auto=format&fit=crop&q=80",
    label: "Mexico",
  },
  cancun: {
    imageUrl:
      "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=1600&auto=format&fit=crop&q=80",
    label: "Mexico",
  },
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format&fit=crop&q=80";

export function getDestinationInfo(destination: string): DestinationInfo {
  const key = destination.toLowerCase().trim();

  for (const [name, info] of Object.entries(destinationMap)) {
    if (key.includes(name) || name.includes(key)) {
      return info;
    }
  }

  return { imageUrl: DEFAULT_IMAGE, label: "Your Adventure" };
}
