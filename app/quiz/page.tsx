"use client";

import { useState, useCallback, useEffect, type TouchEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { QuizProgress } from "@/components/quiz/QuizProgress";
import { QuizCard } from "@/components/quiz/QuizCard";
import { ScentIcon } from "@/components/ScentIcon";
import { Container } from "@/components/layout/Container";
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
  const [vibeText, setVibeText] = useState("");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const totalSteps = 8;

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
      const final = {
        ...answers,
        vibeText: vibeText.trim() || undefined,
      };
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(final));
      }
      router.push("/result");
    }
  };

  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && canNext()) {
        e.preventDefault();
        handleNext();
      }
      if (e.key === "Backspace" && step > 0) {
        const target = e.target as HTMLElement;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault();
          handleBack();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [step, answers, vibeText]);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStartX(e.changedTouches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const diff = touchStartX - endX;
    if (diff > 60 && canNext()) handleNext();
    if (diff < -60 && step > 0) handleBack();
    setTouchStartX(null);
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeInOut" } },
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              Which scent families call to you?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Choose all that feel like you.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {SCENT_OPTIONS.map((s) => (
                <QuizCard
                  key={s}
                  selected={answers.scentTypes.includes(s)}
                  onClick={() => toggleScent(s)}
                >
                  <span className="flex items-center gap-3">
                    <ScentIcon family={s} className="text-2xl" />
                    <span className="font-sans text-body capitalize">{s}</span>
                  </span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 1:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              When does your scent speak loudest?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Select your main occasion.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {OCCASION_OPTIONS.map(({ value, label }) => (
                <QuizCard
                  key={value}
                  selected={answers.occasion === value}
                  onClick={() => setOccasion(value)}
                >
                  <span className="font-sans text-body">{label}</span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 2:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              What mood do you want to leave behind?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Clean, bold, mysterious, or warm.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {VIBE_OPTIONS.map(({ value, label }) => (
                <QuizCard
                  key={value}
                  selected={answers.vibe === value}
                  onClick={() => setVibe(value)}
                >
                  <span className="font-sans text-body">{label}</span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 3:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              How sweet should it feel?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              1 = barely sweet, 5 = decadent.
            </p>
            <div className="mt-8 flex flex-row gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <QuizCard
                  key={n}
                  selected={answers.sweetnessTolerance === n}
                  onClick={() => setSweetness(n)}
                >
                  <span className="font-serif text-headline">{n}</span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 4:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              Preferred fragrance style?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Optional—this helps us tune the fit.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {GENDER_OPTIONS.map(({ value, label }) => (
                <QuizCard
                  key={value}
                  selected={answers.genderPreference === value}
                  onClick={() => setGender(value)}
                >
                  <span className="font-sans text-body">{label}</span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 5:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              Which season feels like you?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Optional—we’ll lean toward this.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {SEASON_OPTIONS.map(({ value, label }) => (
                <QuizCard
                  key={value}
                  selected={answers.seasonPreference === value}
                  onClick={() => setSeason(value)}
                >
                  <span className="font-sans text-body">{label}</span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 6:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              Preferred intensity?
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Soft, moderate, or strong.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {INTENSITY_OPTIONS.map(({ value, label }) => (
                <QuizCard
                  key={value}
                  selected={answers.intensityPreference === value}
                  onClick={() => setIntensity(value)}
                >
                  <span className="font-sans text-body">{label}</span>
                </QuizCard>
              ))}
            </div>
          </>
        );
      case 7:
        return (
          <>
            <h2 className="font-serif text-display text-offwhite">
              Describe your vibe in one sentence
            </h2>
            <p className="mt-3 font-sans text-body text-offwhite/70">
              Optional. “Warm and smoky in winter” or “Clean and minimal.”
            </p>
            <div className="mt-8">
              <textarea
                value={vibeText}
                onChange={(e) => setVibeText(e.target.value)}
                placeholder="e.g. Moody, magnetic, and unforgettable..."
                rows={3}
                maxLength={120}
                className="w-full resize-none rounded-2xl border border-white/10 bg-charcoal/70 px-4 py-3 font-sans text-body text-offwhite placeholder:text-offwhite/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              <p className="mt-2 font-sans text-caption text-offwhite/50">
                We use this only to refine your scent profile.
              </p>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="grain" aria-hidden />
      <main
        className="min-h-screen cinematic-bg py-10 pb-24"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Container size="md">
          <Link
            href="/"
            className="mb-8 inline-block font-sans text-caption text-offwhite/60 underline-offset-2 transition-colors hover:text-accent/70"
          >
            ← Back
          </Link>

          <QuizProgress current={step + 1} total={totalSteps} className="mb-12" />

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={stepVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="min-h-[420px]"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          <div className="mt-14 flex items-center justify-between gap-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 0}
              className="font-sans text-body text-offwhite/60 transition-colors disabled:opacity-40 hover:text-accent/70"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canNext()}
              className="rounded-full bg-accent px-8 py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] text-obsidian shadow-soft transition-all disabled:opacity-50 hover:bg-accent/70 btn-press"
            >
              {step === totalSteps - 1 ? "Reveal my results" : "Next"}
            </button>
          </div>
        </Container>
      </main>
    </>
  );
}
