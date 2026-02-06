"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ScentFamilyPills } from "@/components/result/ScentFamilyPills";
import { PerfumeCard } from "@/components/result/PerfumeCard";
import { RefineToggles } from "@/components/result/RefineToggles";
import { OccasionSwitcher } from "@/components/result/OccasionSwitcher";
import { ShareCard } from "@/components/result/ShareCard";
import { FeedbackButtons } from "@/components/result/FeedbackButtons";
import { Container } from "@/components/layout/Container";
import {
  buildSignatureProfile,
  getTopPerfumes,
} from "@/lib/quizLogic";
import type {
  QuizAnswers,
  Perfume,
  RefineFilters,
  Occasion,
} from "@/lib/types";

const STORAGE_KEY = "signature-scent-quiz-answers";

type ResultPerfume = Perfume & { matchReason: string };

export default function ResultPage() {
  const [profile, setProfile] = useState<ReturnType<typeof buildSignatureProfile> | null>(null);
  const [answers, setAnswers] = useState<QuizAnswers | null>(null);
  const [perfumes, setPerfumes] = useState<ResultPerfume[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [refine, setRefine] = useState<RefineFilters>({});
  const [occasionOverride, setOccasionOverride] = useState<Occasion | null>(null);
  const [showShareCard, setShowShareCard] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setLoaded(true);
      return;
    }
    try {
      const parsed: QuizAnswers = JSON.parse(raw);
      setAnswers(parsed);
      const p = buildSignatureProfile(parsed);
      setProfile(p);
      const top = getTopPerfumes(parsed, p, 3);
      setPerfumes(top);
    } catch {
      // invalid
    }
    setLoaded(true);
  }, []);

  const effectiveOccasion = occasionOverride ?? answers?.occasion ?? "daily";

  const recommendations = useMemo(() => {
    if (!answers || !profile) return [];
    const hasRefine = Object.values(refine).some(Boolean);
    return getTopPerfumes(answers, profile, 3, {
      occasionOverride: occasionOverride ?? undefined,
      refine: hasRefine ? refine : undefined,
    });
  }, [answers, profile, refine, occasionOverride]);

  const handleShare = async () => {
    if (!profile) return;
    const text = `My signature scent: ${profile.dominantFamily}. Find yours at ${typeof window !== "undefined" ? window.location.origin : ""}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Signature Scent",
          text,
          url: window.location.origin,
        });
      } catch {
        copyFallback(text);
      }
    } else {
      setShowShareCard(true);
      copyFallback(text);
    }
  };

  const copyFallback = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      if (!navigator.share) setShowShareCard(true);
    });
  };

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center cinematic-bg">
        <p className="font-sans text-body text-offwhite/70">Summoning your results…</p>
      </main>
    );
  }

  if (!profile || !answers) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-8 cinematic-bg px-6">
        <p className="text-center font-sans text-body text-offwhite/70">
          No results found. Take the quiz first.
        </p>
        <Link
          href="/quiz"
          className="rounded-full bg-accent px-8 py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] text-obsidian shadow-soft hover:bg-accent/70"
        >
          Start the Quiz
        </Link>
      </main>
    );
  }

  const displayPerfumes = recommendations.length > 0 ? recommendations : perfumes;

  return (
    <>
      <div className="grain" aria-hidden />
      <main className="min-h-screen cinematic-bg py-10 pb-24">
        <Container size="md">
          <Link
            href="/"
            className="mb-10 inline-block font-sans text-caption text-offwhite/60 underline-offset-2 transition-colors hover:text-accent/70"
          >
            ← Home
          </Link>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="mb-16"
          >
            <p className="font-sans text-overline uppercase tracking-[0.3em] text-offwhite/60">
              Your signature scent
            </p>
            <ScentFamilyPills
              dominant={profile.dominantFamily}
              secondary={profile.secondaryFamily}
              className="mt-5"
            />
            <h1 className="mt-6 font-serif text-display capitalize text-offwhite">
              {profile.dominantFamily}
              {profile.secondaryFamily && (
                <span className="text-offwhite/50"> + {profile.secondaryFamily}</span>
              )}
            </h1>
            <p className="mt-5 font-sans text-body-lg text-offwhite/70">
              {profile.description}
            </p>
            <p className="mt-3 font-sans text-body text-offwhite/80">
              {profile.personality}
            </p>
          </motion.section>

          <div className="mb-12 space-y-6">
            <div>
              <p className="mb-3 font-sans text-caption font-medium uppercase tracking-[0.25em] text-offwhite/60">
                Refine the mood
              </p>
              <RefineToggles value={refine} onChange={setRefine} />
            </div>
            <div>
              <p className="mb-3 font-sans text-caption font-medium uppercase tracking-[0.25em] text-offwhite/60">
                Occasion
              </p>
              <OccasionSwitcher
                value={effectiveOccasion}
                onChange={(o) => setOccasionOverride(o)}
              />
            </div>
          </div>

          <h2 className="mb-6 font-serif text-headline text-offwhite">
            Your top three
          </h2>

          <AnimatePresence>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
              className="space-y-8"
            >
              {displayPerfumes.map((p, i) => (
                <motion.li
                  key={p.id ?? `${p.name}-${p.brand}`}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
                  }}
                >
                  <PerfumeCard perfume={p} rank={i + 1} />
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-14 border-t border-white/10 pt-10">
            <FeedbackButtons />
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] text-obsidian shadow-soft transition-all hover:bg-accent/70 btn-press"
            >
              Retake quiz
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-transparent px-8 py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] text-offwhite transition-all hover:border-accent/70 hover:text-accent/70 btn-press"
            >
              Share result
            </button>
          </div>

          {showShareCard && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="mt-14 rounded-2xl border border-white/10 bg-charcoal/70 p-8 backdrop-blur-xl"
            >
              <p className="mb-4 font-sans text-caption text-offwhite/60">
                Share this card:
              </p>
              <ShareCard profile={profile} />
            </motion.div>
          )}
        </Container>
      </main>
    </>
  );
}
