import type {
  QuizAnswers,
  ScentFamily,
  SignatureProfile,
  RecommendationOptions,
} from "./types";
import type { Perfume } from "./types";
import perfumesData from "@/data/perfumes.json";

const PERFUMES: Perfume[] = perfumesData as Perfume[];

const SCENT_SELECTION_POINTS = 3;
const VIBE_BONUS: Record<string, Partial<Record<ScentFamily, number>>> = {
  clean: { fresh: 2 },
  bold: { spicy: 2, dark: 2 },
  mysterious: { dark: 2, woody: 1 },
  warm: { sweet: 2, woody: 1, spicy: 1 },
};

/** Maps keywords from "describe your vibe" text to scent family points (interpretation only, no AI/API) */
const VIBE_TEXT_KEYWORDS: Record<ScentFamily, string[]> = {
  floral: ["flower", "floral", "rose", "jasmine", "romantic", "soft", "delicate", "garden", "bloom"],
  sweet: ["sweet", "vanilla", "warm", "cozy", "gourmand", "honey", "sugar", "comfort"],
  dark: ["dark", "mysterious", "night", "intense", "deep", "moody", "seductive", "oud", "leather"],
  fresh: ["fresh", "clean", "light", "citrus", "summer", "air", "clean", "minimal", "cool"],
  woody: ["woody", "wood", "earth", "natural", "forest", "cedar", "sandalwood", "grounded"],
  spicy: ["spicy", "bold", "warm", "pepper", "cinnamon", "fire", "intense", "powerful"],
};

function vibeTextToScentScores(text: string): Partial<Record<ScentFamily, number>> {
  if (!text || typeof text !== "string") return {};
  const lower = text.toLowerCase().trim();
  const scores: Partial<Record<ScentFamily, number>> = {};
  (Object.entries(VIBE_TEXT_KEYWORDS) as [ScentFamily, string[]][]).forEach(
    ([family, keywords]) => {
      const matchCount = keywords.filter((k) => lower.includes(k)).length;
      if (matchCount > 0) scores[family] = Math.min(matchCount, 2);
    }
  );
  return scores;
}

/**
 * Builds a score map for each scent family from quiz answers and optional vibe text.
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

  answers.scentTypes.forEach((s) => {
    scores.set(s, (scores.get(s) ?? 0) + SCENT_SELECTION_POINTS);
  });

  const vibeBonus = VIBE_BONUS[answers.vibe];
  if (vibeBonus) {
    Object.entries(vibeBonus).forEach(([family, points]) => {
      if (points)
        scores.set(
          family as ScentFamily,
          (scores.get(family as ScentFamily) ?? 0) + points
        );
    });
  }

  const vibeTextScores = vibeTextToScentScores(answers.vibeText ?? "");
  Object.entries(vibeTextScores).forEach(([family, points]) => {
    if (points)
      scores.set(
        family as ScentFamily,
        (scores.get(family as ScentFamily) ?? 0) + points
      );
  });

  return scores;
}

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

const PROFILE_COPY: Record<
  ScentFamily,
  { description: string; personality: string }
> = {
  floral: {
    description:
      "Romantic and delicate—you’re drawn to blooms and soft elegance.",
    personality:
      "You gravitate toward scents that feel timeless and graceful, both classic and quietly modern.",
  },
  sweet: {
    description:
      "Warm and inviting—you love gourmands and comforting, memorable notes.",
    personality:
      "Your style is approachable and lasting: sweet without overwhelming, memorable without shouting.",
  },
  dark: {
    description:
      "Mysterious and intense—you’re drawn to depth and complexity.",
    personality:
      "You prefer fragrances that make a statement and leave a lasting impression.",
  },
  fresh: {
    description:
      "Clean and effortless—you prefer crisp, airy, easy-to-wear scents.",
    personality:
      "You love fragrances that feel light, versatile, and at home every day.",
  },
  woody: {
    description:
      "Grounded and refined—you appreciate natural, earthy, sophisticated notes.",
    personality:
      "You value sophistication and subtle strength in what you wear.",
  },
  spicy: {
    description:
      "Bold and confident—you like warmth, character, and a bit of fire.",
    personality:
      "You enjoy scents that feel distinctive and full of personality.",
  },
};

export function buildSignatureProfile(answers: QuizAnswers): SignatureProfile {
  const scoreMap = scoreScentFamilies(answers);
  const [dominant, secondary] = getTopScentFamilies(scoreMap);

  const primary = PROFILE_COPY[dominant];
  const secondaryPhrase = secondary
    ? ` With a touch of ${secondary}.`
    : "";

  return {
    dominantFamily: dominant,
    secondaryFamily: secondary ?? undefined,
    description: primary.description + secondaryPhrase,
    personality: primary.personality,
  };
}

/** Effective occasion for scoring: quiz answer or override */
function getEffectiveOccasion(
  answers: QuizAnswers,
  options?: RecommendationOptions
): string {
  return options?.occasionOverride ?? answers.occasion;
}

/**
 * Scores one perfume. Refine filters bias the score (sweetness, dark, fresh, intensity).
 */
function scorePerfume(
  perfume: Perfume,
  dominantFamily: ScentFamily,
  secondaryFamily: ScentFamily | null,
  answers: QuizAnswers,
  options?: RecommendationOptions
): number {
  if (answers.genderPreference !== "any") {
  if (
    perfume.gender !== answers.genderPreference &&
    perfume.gender !== "unisex"
  )
    return 0;
  }

  const occasion = getEffectiveOccasion(answers, options);
  const sweetnessTolerance = answers.sweetnessTolerance;
  const refine = options?.refine;

  let sweetnessAdjusted = sweetnessTolerance;
  if (refine?.moreSweet) sweetnessAdjusted = Math.min(5, sweetnessTolerance + 1);
  const sweetnessDiff = Math.abs(perfume.sweetness_level - sweetnessAdjusted);
  if (sweetnessDiff > 2) return 0;
  const sweetnessScore = 3 - sweetnessDiff;

  const occasionMatch = perfume.best_occasion === occasion ? 2 : 0.5;

  let bonus = 0;
  if (
    answers.seasonPreference &&
    answers.seasonPreference !== "any" &&
    perfume.season === answers.seasonPreference
  )
    bonus += 0.5;
  let intensityPreference = answers.intensityPreference;
  if (refine?.lessIntense) intensityPreference = "soft";
  if (
    intensityPreference &&
    intensityPreference !== "any" &&
    perfume.intensity === intensityPreference
  )
    bonus += 0.5;

  const families = perfume.scent_families;
  let familyScore = 0;
  if (families.includes(dominantFamily)) familyScore = 3;
  else if (secondaryFamily && families.includes(secondaryFamily))
    familyScore = 2;
  else if (
    families.some((f) => f === dominantFamily || f === secondaryFamily)
  )
    familyScore = 1;
  if (familyScore === 0) return 0;

  let refineBonus = 0;
  if (refine?.moreDark && families.includes("dark")) refineBonus += 1;
  if (refine?.fresher && families.includes("fresh")) refineBonus += 1;
  if (refine?.moreSweet && perfume.sweetness_level >= 4) refineBonus += 0.5;

  return (
    familyScore * 2 +
    sweetnessScore +
    occasionMatch +
    bonus +
    refineBonus
  );
}

const MATCH_REASONS: Record<string, string> = {
  floral:
    "It echoes your love for floral, elegant scents—timeless and graceful.",
  sweet:
    "It aligns with your preference for sweet, comforting notes—warm and memorable.",
  dark:
    "It fits your taste for depth and intensity—memorable and bold.",
  fresh:
    "It suits your clean, everyday style—light and easy to wear.",
  woody:
    "It echoes your refined, woody preferences—grounded and sophisticated.",
  spicy:
    "It matches your bold, character-driven taste—warm and distinctive.",
};

/**
 * Returns top N perfumes. Supports occasion override and refine filters.
 */
export function getTopPerfumes(
  answers: QuizAnswers,
  profile: SignatureProfile,
  n: number = 3,
  options?: RecommendationOptions
): Array<Perfume & { matchReason: string }> {
  const { dominantFamily, secondaryFamily } = profile;
  const scored = PERFUMES.map((p) => ({
    perfume: p,
    score: scorePerfume(
      p,
      dominantFamily,
      secondaryFamily ?? null,
      answers,
      options
    ),
  }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, n).map(({ perfume }) => ({
    ...perfume,
    matchReason:
      MATCH_REASONS[dominantFamily] ??
      "This fragrance aligns with your signature scent profile.",
  }));
}
