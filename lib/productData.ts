export interface Product {
  id: number;
  name: string;
  notes: string;
  description: string;
  fullDescription: string;
  image: string;
  color: string;
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  stats: {
    intensity: number;
    longevity: number;
    sillage: number;
  };
}

export const products: Product[] = [
  {
    id: 1,
    name: "Obsidian Night",
    notes: "Black Orchid, Vetiver, Smoked Vanilla",
    description: "A deep, enigmatic journey into the heart of the night.",
    fullDescription: "Obsidian Night is our most profound creation. It opens with the rare and haunting aroma of Black Orchid, drifting seamlessly into the earthy roots of Vetiver, and finally settling into a base of Smoked Vanilla that lingers like a secret shared in the dark.",
    image: "/perfumes/p1.jpeg",
    color: "#1a1a1a",
    topNotes: ["Black Orchid", "Pink Pepper", "Bitter Orange"],
    middleNotes: ["Vetiver", "Ylang-Ylang", "Clove"],
    baseNotes: ["Smoked Vanilla", "Patchouli", "Sandalwood"],
    stats: {
      intensity: 9,
      longevity: 10,
      sillage: 8
    }
  },
  {
    id: 2,
    name: "Luminous Dawn",
    notes: "Bergamot, White Tea, Jasmine",
    description: "The crisp, invigorating essence of a new beginning.",
    fullDescription: "Capturing the first light of day, Luminous Dawn is a celebration of clarity and grace. The sparkle of Italian Bergamot meets the serene purity of White Tea, balanced by the timeless elegance of night-blooming Jasmine.",
    image: "/perfumes/p2.jpeg",
    color: "#f5e6d3",
    topNotes: ["Bergamot", "Lemon", "Sea Salt"],
    middleNotes: ["White Tea", "Jasmine", "Lily of the Valley"],
    baseNotes: ["White Musk", "Cedarwood", "Amber"],
    stats: {
      intensity: 6,
      longevity: 7,
      sillage: 5
    }
  },
  {
    id: 3,
    name: "Velvet Rose & Oud",
    notes: "Damask Rose, Agarwood, Praline",
    description: "A decadent fusion of floral royalty and ancient wood.",
    fullDescription: "A scent of pure opulence. Velvet Rose & Oud pairs the classic romance of Damask Rose with the dark, smoky intensity of sustainably sourced Agarwood. A touch of Praline adds a subtle, gourmand sweetness that rounds out the experience.",
    image: "/perfumes/p3.jpeg",
    color: "#8b3a3a",
    topNotes: ["Damask Rose", "Saffron", "Geranium"],
    middleNotes: ["Agarwood (Oud)", "Patchouli", "Iris"],
    baseNotes: ["Praline", "Amber", "Leather"],
    stats: {
      intensity: 10,
      longevity: 9,
      sillage: 10
    }
  },
  {
    id: 4,
    name: "Azure Breeze",
    notes: "Sea Salt, Sage, Ambrette",
    description: "The untamed spirit of the rugged coastline.",
    fullDescription: "Azure Breeze is an olfactory escape to where the cliffs meet the ocean. The mineral scent of Sea Salt is invigorated by the woody earthiness of Sage, while Ambrette seeds provide a sophisticated, musky depth.",
    image: "/perfumes/p4.jpeg",
    color: "#305c79",
    topNotes: ["Sea Salt", "Grapefruit", "Mandarin"],
    middleNotes: ["Sage", "Ambrette", "Rosemary"],
    baseNotes: ["Driftwood", "Algae", "Musk"],
    stats: {
      intensity: 7,
      longevity: 8,
      sillage: 7
    }
  },
  {
    id: 5,
    name: "Golden Amber",
    notes: "Ambergris, Sandalwood, Saffron",
    description: "A warm, radiant embrace of liquid gold.",
    fullDescription: "Rich and multifaceted, Golden Amber glows with the warmth of a setting sun. Exotic Saffron provides a spicy prelude to the creamy heart of Sandalwood, all anchored by the oceanic, saline depth of natural Ambergris.",
    image: "/perfumes/p5.jpeg",
    color: "#b8860b",
    topNotes: ["Saffron", "Cinnamon", "Cardamom"],
    middleNotes: ["Sandalwood", "Labdanum", "Honey"],
    baseNotes: ["Ambergris", "Vanilla", "Benzoin"],
    stats: {
      intensity: 8,
      longevity: 9,
      sillage: 8
    }
  },
  {
    id: 6,
    name: "Emerald Moss",
    notes: "Oakmoss, Green Vetiver, Juniper",
    description: "The verdant stillness of an ancient forest.",
    fullDescription: "Deeply green and intensely fresh, Emerald Moss evokes the dew-covered floor of a hidden woods. Oakmoss and Green Vetiver create a powerful earthy foundation, brightened by the sharp, gin-like snap of Juniper berries.",
    image: "/perfumes/p6.jpeg",
    color: "#2e4a36",
    topNotes: ["Juniper", "Pine", "Galbanum"],
    middleNotes: ["Green Vetiver", "Mint", "Cypress"],
    baseNotes: ["Oakmoss", "Fir Balsam", "Woodsmoke"],
    stats: {
      intensity: 8,
      longevity: 8,
      sillage: 7
    }
  },
  {
    id: 7,
    name: "Midnight Iris",
    notes: "Iris, Leather, Patchouli",
    description: "Sophisticated, powdery, and unmistakably bold.",
    fullDescription: "Midnight Iris is a study in contrasts. The delicate, powdery elegance of Iris Pallida is draped over a rugged, masculine base of worn Leather and dark Patchouli, creating a scent that is both vulnerable and powerful.",
    image: "/perfumes/p7.jpeg",
    color: "#3b2a4a",
    topNotes: ["Iris", "Violet", "Angelica"],
    middleNotes: ["Leather", "Orris Root", "Lavender"],
    baseNotes: ["Patchouli", "Civet", "Musk"],
    stats: {
      intensity: 7,
      longevity: 8,
      sillage: 6
    }
  },
  {
    id: 8,
    name: "Crystal Citrus",
    notes: "Grapefruit, Neroli, White Musk",
    description: "A blinding burst of solar energy and purity.",
    fullDescription: "Crystal Citrus is a masterclass in minimalism. Cold-pressed Grapefruit and orange blossoms of Neroli create a crisp, luminous aura that is softened and sustained by a base of shimmering White Musk.",
    image: "/perfumes/p8.jpeg",
    color: "#7e8b91",
    topNotes: ["Grapefruit", "Lime", "Petitgrain"],
    middleNotes: ["Neroli", "Orange Blossom", "Ginger"],
    baseNotes: ["White Musk", "Cedar", "Iso E Super"],
    stats: {
      intensity: 6,
      longevity: 6,
      sillage: 6
    }
  },
  {
    id: 9,
    name: "Royal Oud",
    notes: "Oud, Cedar, Spice",
    description: "The majestic scent of royalty and heritage.",
    fullDescription: "A fragrance of unparalleled tradition. Royal Oud features the finest cedarwood and spices, supporting a heart of rare Oud that has been aged for decades. It is the scent of power, refined through centuries of alchemy.",
    image: "/perfumes/p9.jpeg",
    color: "#4a3b2a",
    topNotes: ["Pink Pepper", "Lemon", "Sicilian Berries"],
    middleNotes: ["Cedarwood", "Angelica", "Galbanum"],
    baseNotes: ["Oud", "Sandalwood", "Tonka Bean"],
    stats: {
      intensity: 9,
      longevity: 10,
      sillage: 9
    }
  }
];
