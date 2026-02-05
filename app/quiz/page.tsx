"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ProgressBar } from "@/components/ProgressBar";
import { ScentIcon } from "@/components/ScentIcon";
import type {
  QuizAnswers,
  ScentFamily,
  Occasion,
  Vibe,
  GenderPreference,
  SeasonPreference,
  IntensityPreference,
} from "@/lib/types";

const STORAGE_KEY = "signature-scent-quiz-answers";

const SCENT_OPTIONS: ScentFamily[] = [
  "floral",
  "sweet",
  "dark",
  "fresh",
  "woody",
  "spicy",
];

const OCCASION_OPTIONS: { value: Occasion; label: string }[] = [
  { value: "daily", label: "Daily wear" },
  { value: "date", label: "Date night" },
  { value: "night", label: "Night out" },
  { value: "special", label: "Special events" },
];

const VIBE_OPTIONS: { value: Vibe; label: string }[] = [
  { value: "clean", label: "Clean" },
  { value: "bold", label: "Bold" },
  { value: "mysterious", label: "Mysterious" },
  { value: "warm", label: "Warm" },
];

const GENDER_OPTIONS: { value: GenderPreference; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "feminine", label: "Feminine" },
  { value: "masculine", label: "Masculine" },
  { value: "unisex", label: "Unisex" },
];

const SEASON_OPTIONS: { value: SeasonPreference; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "spring", label: "Spring" },
  { value: "summer", label: "Summer" },
  { value: "fall", label: "Fall" },
  { value: "winter", label: "Winter" },
];

const INTENSITY_OPTIONS: { value: IntensityPreference; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "soft", label: "Soft" },
  { value: "moderate", label: "Moderate" },
  { value: "strong", label: "Strong" },
];

const defaultAnswers: QuizAnswers = {
  scentTypes: [],
  occasion: "daily",
  vibe: "clean",
  sweetnessTolerance: 3,
  genderPreference: "any",
  seasonPreference: "any",
  intensityPreference: "any",
};

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(defaultAnswers);

  const totalSteps = 7;

  const toggleScent = useCallback((s: ScentFamily) => {
    setAnswers((prev) => ({
      ...prev,
      scentTypes: prev.scentTypes.includes(s)
        ? prev.scentTypes.filter((x) => x !== s)
        : [...prev.scentTypes, s],
    }));
  }, []);

  const setOccasion = useCallback((o: Occasion) => {
    setAnswers((prev) => ({ ...prev, occasion: o }));
  }, []);
  const setVibe = useCallback((v: Vibe) => {
    setAnswers((prev) => ({ ...prev, vibe: v }));
  }, []);
  const setSweetness = useCallback((n: number) => {
    setAnswers((prev) => ({ ...prev, sweetnessTolerance: n }));
  }, []);
  const setGender = useCallback((g: GenderPreference) => {
    setAnswers((prev) => ({ ...prev, genderPreference: g }));
  }, []);
  const setSeason = useCallback((s: SeasonPreference) => {
    setAnswers((prev) => ({ ...prev, seasonPreference: s }));
  }, []);
  const setIntensity = useCallback((i: IntensityPreference) => {
    setAnswers((prev) => ({ ...prev, intensityPreference: i }));
  }, []);

  const canNext = () => {
    if (step === 0) return answers.scentTypes.length > 0;
    return true;
  };

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      }
      router.push("/result");
    }
  };

  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  return (
    <main className="min-h-screen bg-cream px-4 py-8 pb-24">
      <div className="mx-auto max-w-lg">
        <Link
          href="/"
          className="mb-8 inline-block font-sans text-sm text-stone underline-offset-2 hover:underline"
        >
          ← Back
        </Link>

        <ProgressBar current={step + 1} total={totalSteps} className="mb-10" />

        <div
          key={step}
          className="animate-slide-up"
          style={{ animationDuration: "0.35s" }}
        >
          {/* Q1: Scent types */}
          {step === 0 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                Which scent types do you love?
              </h2>
              <p className="mt-2 text-stone">Select all that appeal to you.</p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {SCENT_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleScent(s)}
                    className={`flex items-center gap-2 rounded-sm border px-4 py-3 text-left font-sans text-sm transition-all ${
                      answers.scentTypes.includes(s)
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    <ScentIcon family={s} />
                    <span className="capitalize">{s}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Q2: Occasion */}
          {step === 1 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                When do you wear fragrance most?
              </h2>
              <p className="mt-2 text-stone">Pick your main occasion.</p>
              <div className="mt-6 flex flex-col gap-2">
                {OCCASION_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setOccasion(value)}
                    className={`rounded-sm border px-4 py-3 text-left font-sans text-sm transition-all ${
                      answers.occasion === value
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Q3: Vibe */}
          {step === 2 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                What vibe do you want?
              </h2>
              <p className="mt-2 text-stone">Clean, bold, mysterious, or warm.</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {VIBE_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setVibe(value)}
                    className={`rounded-sm border px-4 py-3 text-left font-sans text-sm transition-all ${
                      answers.vibe === value
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Q4: Sweetness */}
          {step === 3 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                How much sweetness do you like?
              </h2>
              <p className="mt-2 text-stone">1 = not sweet, 5 = very sweet.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSweetness(n)}
                    className={`h-12 w-12 rounded-sm border font-sans text-sm transition-all ${
                      answers.sweetnessTolerance === n
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-stone">
                You chose: {answers.sweetnessTolerance}
              </p>
            </>
          )}

          {/* Q5: Gender */}
          {step === 4 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                Preferred fragrance style?
              </h2>
              <p className="mt-2 text-stone">We’ll match accordingly.</p>
              <div className="mt-6 flex flex-col gap-2">
                {GENDER_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setGender(value)}
                    className={`rounded-sm border px-4 py-3 text-left font-sans text-sm transition-all ${
                      answers.genderPreference === value
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Q6: Season */}
          {step === 5 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                Favorite season to wear fragrance?
              </h2>
              <p className="mt-2 text-stone">Optional—we’ll lean toward this.</p>
              <div className="mt-6 flex flex-col gap-2">
                {SEASON_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSeason(value)}
                    className={`rounded-sm border px-4 py-3 text-left font-sans text-sm transition-all ${
                      answers.seasonPreference === value
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Q7: Intensity */}
          {step === 6 && (
            <>
              <h2 className="font-serif text-2xl text-ink">
                Preferred intensity?
              </h2>
              <p className="mt-2 text-stone">Soft, moderate, or strong.</p>
              <div className="mt-6 flex flex-col gap-2">
                {INTENSITY_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setIntensity(value)}
                    className={`rounded-sm border px-4 py-3 text-left font-sans text-sm transition-all ${
                      answers.intensityPreference === value
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-sand bg-white text-ink hover:border-stone"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            className="font-sans text-sm text-stone disabled:opacity-40 hover:text-ink"
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!canNext()}
            className="rounded-sm bg-ink px-6 py-3 font-sans text-sm font-medium text-cream disabled:opacity-50 hover:bg-charcoal"
          >
            {step === totalSteps - 1 ? "See my results" : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}
