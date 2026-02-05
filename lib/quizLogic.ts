import type { QuizAnswers, ScentFamily, SignatureProfile } from "./types";
import type { Perfume } from "./types";
import perfumesData from "@/data/perfumes.json";

const PERFUMES: Perfume[] = perfumesData as Perfume[];

// Points awarded when user selects a scent type
const SCENT_SELECTION_POINTS = 3;
// Vibe maps to extra points for certain families
const VIBE_BONUS: Record<string, Partial<Record<ScentFamily, number>>> = {
  clean: { fresh: 2 },
  bold: { spicy: 2, dark: 2 },
  mysterious: { dark: 2, woody: 1 },
  warm: { sweet: 2, woody: 1, spicy: 1 },
};

/**
 * Builds a score map for each scent family based on quiz answers.
 * User's selected scent types get the most weight; vibe adds bonus.
 */
export function scoreScentFamilies(answers: QuizAnswers): Map<ScentFamily, number> {
  const scores = new Map<ScentFamily, number>();
  const families: ScentFamily[] = [
    "floral",
    "sweet",
    "dark",
    "fresh",
    "woody",
    "spicy",
  ];
  families.forEach((f) => scores.set(f, 0));

  // Add points for each selected scent type
  answers.scentTypes.forEach((s) => {
    scores.set(s, (scores.get(s) ?? 0) + SCENT_SELECTION_POINTS);
  });

  // Vibe bonus
  const vibeBonus = VIBE_BONUS[answers.vibe];
  if (vibeBonus) {
    Object.entries(vibeBonus).forEach(([family, points]) => {
      if (points) scores.set(family as ScentFamily, (scores.get(family as ScentFamily) ?? 0) + points);
    });
  }

  return scores;
}

/**
 * Gets the top 1–2 scent families from the score map (by value, descending).
 */
export function getTopScentFamilies(
  scoreMap: Map<ScentFamily, number>
): [ScentFamily, ScentFamily | null] {
  const sorted = Array.from(scoreMap.entries())
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  const first = sorted[0]?.[0] ?? "fresh";
  const second = sorted[1]?.[0] ?? null;
  return [first, second];
}

/**
 * Builds the signature profile: dominant (and optional secondary) family plus copy.
 */
export function buildSignatureProfile(answers: QuizAnswers): SignatureProfile {
  const scoreMap = scoreScentFamilies(answers);
  const [dominant, secondary] = getTopScentFamilies(scoreMap);

  const descriptions: Record<ScentFamily, { description: string; personality: string }> = {
    floral: {
      description: "Romantic and delicate, with a love for blooms and soft elegance.",
      personality: "You gravitate toward timeless, graceful scents that feel both classic and modern.",
    },
    sweet: {
      description: "Warm and inviting, with a fondness for gourmand and comforting notes.",
      personality: "Your style is approachable and memorable—sweet without overwhelming.",
    },
    dark: {
      description: "Mysterious and intense, drawn to depth and complexity.",
      personality: "You prefer scents that make a statement and leave a lasting impression.",
    },
    fresh: {
      description: "Clean and effortless, with a preference for crisp, airy fragrances.",
      personality: "You love scents that feel light, versatile, and easy to wear every day.",
    },
    woody: {
      description: "Grounded and refined, with an appreciation for natural, earthy notes.",
      personality: "You value sophistication and subtle strength in your fragrance choices.",
    },
    spicy: {
      description: "Bold and confident, with a taste for warmth and character.",
      personality: "You enjoy scents that feel distinctive and full of personality.",
    },
  };

  const primary = descriptions[dominant];
  const secondaryText = secondary ? ` With a touch of ${secondary}.` : "";

  return {
    dominantFamily: dominant,
    secondaryFamily: secondary ?? undefined,
    description: primary.description + secondaryText,
    personality: primary.personality,
  };
}

/**
 * Scores a single perfume against the user's profile and filters.
 * Higher score = better match. Returns 0 if filters exclude it.
 */
function scorePerfume(
  perfume: Perfume,
  dominantFamily: ScentFamily,
  secondaryFamily: ScentFamily | null,
  answers: QuizAnswers
): number {
  // Gender filter
  if (answers.genderPreference !== "any") {
    if (perfume.gender !== answers.genderPreference && perfume.gender !== "unisex") {
      return 0;
    }
  }

  // Sweetness: prefer perfumes within ±1 of user's tolerance
  const sweetnessDiff = Math.abs(perfume.sweetness_level - answers.sweetnessTolerance);
  if (sweetnessDiff > 2) return 0;
  const sweetnessScore = 3 - sweetnessDiff;

  // Occasion: exact match best, then any
  const occasionMatch = perfume.best_occasion === answers.occasion ? 2 : 0.5;

  // Optional: season and intensity (soft bonus)
  let bonus = 0;
  if (answers.seasonPreference && answers.seasonPreference !== "any" && perfume.season === answers.seasonPreference) bonus += 0.5;
  if (answers.intensityPreference && answers.intensityPreference !== "any" && perfume.intensity === answers.intensityPreference) bonus += 0.5;

  // Scent family: dominant match = highest, secondary = medium, any overlap = low
  const families = perfume.scent_families;
  let familyScore = 0;
  if (families.includes(dominantFamily)) familyScore = 3;
  else if (secondaryFamily && families.includes(secondaryFamily)) familyScore = 2;
  else if (
    families.some((f) => f === dominantFamily || f === secondaryFamily)
  ) {
    familyScore = 1;
  }
  if (familyScore === 0) return 0;

  return familyScore * 2 + sweetnessScore + occasionMatch + bonus;
}

/**
 * Returns top N perfumes for the user, sorted by match score.
 * Includes a short "why this suits you" reason.
 */
export function getTopPerfumes(
  answers: QuizAnswers,
  profile: SignatureProfile,
  n: number = 3
): Array<Perfume & { matchReason: string }> {
  const { dominantFamily, secondaryFamily } = profile;
  const scored = PERFUMES.map((p) => ({
    perfume: p,
    score: scorePerfume(
      p,
      dominantFamily,
      secondaryFamily ?? null,
      answers
    ),
  }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const reasons: Record<string, string> = {
    floral: "Matches your love for floral and elegant scents.",
    sweet: "Aligns with your preference for sweet, comforting notes.",
    dark: "Fits your taste for deep, memorable fragrances.",
    fresh: "Suits your clean, everyday style.",
    woody: "Echoes your refined, woody preferences.",
    spicy: "Matches your bold, character-driven taste.",
  };

  return scored.slice(0, n).map(({ perfume }) => ({
    ...perfume,
    matchReason:
      reasons[dominantFamily] ||
      "This fragrance aligns with your signature scent profile.",
  }));
}
