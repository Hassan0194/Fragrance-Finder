// Scent families used in scoring and matching
export type ScentFamily =
  | "floral"
  | "sweet"
  | "dark"
  | "fresh"
  | "woody"
  | "spicy";

export type Occasion = "daily" | "date" | "night" | "special";
export type Vibe = "clean" | "bold" | "mysterious" | "warm";
export type GenderPreference = "masculine" | "feminine" | "unisex" | "any";
export type SeasonPreference = "spring" | "summer" | "fall" | "winter" | "any";
export type IntensityPreference = "soft" | "moderate" | "strong" | "any";

export interface Perfume {
  id?: string;
  name: string;
  brand: string;
  scent_families: string[];
  main_notes: string[];
  gender: string;
  best_occasion: string;
  season: string;
  sweetness_level: number;
  intensity: string;
  budget: string;
}

export interface QuizAnswers {
  scentTypes: ScentFamily[];
  occasion: Occasion;
  vibe: Vibe;
  sweetnessTolerance: number;
  genderPreference: GenderPreference;
  seasonPreference?: SeasonPreference;
  intensityPreference?: IntensityPreference;
  vibeText?: string;
}

/** Refine results: bias toward more/less of a quality without changing profile */
export interface RefineFilters {
  moreSweet?: boolean;
  moreDark?: boolean;
  fresher?: boolean;
  lessIntense?: boolean;
}

/** Options when fetching recommendations (e.g. occasion override, refine filters) */
export interface RecommendationOptions {
  occasionOverride?: Occasion;
  refine?: RefineFilters;
}

export interface SignatureProfile {
  dominantFamily: ScentFamily;
  secondaryFamily?: ScentFamily;
  description: string;
  personality: string;
}
