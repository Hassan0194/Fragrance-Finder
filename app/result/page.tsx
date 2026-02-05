"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ScentIcon } from "@/components/ScentIcon";
import {
  buildSignatureProfile,
  getTopPerfumes,
} from "@/lib/quizLogic";
import type { QuizAnswers, Perfume } from "@/lib/types";

const STORAGE_KEY = "signature-scent-quiz-answers";

type ResultPerfume = Perfume & { matchReason: string };

export default function ResultPage() {
  const [profile, setProfile] = useState<ReturnType<typeof buildSignatureProfile> | null>(null);
  const [perfumes, setPerfumes] = useState<ResultPerfume[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setLoaded(true);
      return;
    }
    try {
      const answers: QuizAnswers = JSON.parse(raw);
      const p = buildSignatureProfile(answers);
      const top = getTopPerfumes(answers, p, 3);
      setProfile(p);
      setPerfumes(top);
    } catch {
      // invalid stored data
    }
    setLoaded(true);
  }, []);

  const handleShare = async () => {
    if (!profile) return;
    const text = `My signature scent profile: ${profile.dominantFamily}. Find yours at ${typeof window !== "undefined" ? window.location.origin : ""}`;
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
      copyFallback(text);
    }
  };

  const copyFallback = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      alert("Link copied to clipboard.");
    });
  };

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream">
        <p className="font-sans text-stone">Loading your results…</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-cream px-6">
        <p className="text-center font-sans text-stone">
          No results found. Take the quiz first.
        </p>
        <Link
          href="/quiz"
          className="rounded-sm bg-ink px-6 py-3 font-sans text-sm font-medium text-cream hover:bg-charcoal"
        >
          Start the Quiz
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream px-4 py-8 pb-24">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="mb-8 inline-block font-sans text-sm text-stone underline-offset-2 hover:underline"
        >
          ← Home
        </Link>

        <section className="mb-12 animate-fade-in">
          <div className="mb-4 flex items-center gap-2">
            <ScentIcon family={profile.dominantFamily} />
            <span className="font-sans text-sm uppercase tracking-wider text-stone">
              Your signature profile
            </span>
          </div>
          <h1 className="font-serif text-3xl capitalize text-ink">
            {profile.dominantFamily}
            {profile.secondaryFamily && (
              <span className="text-stone"> + {profile.secondaryFamily}</span>
            )}
          </h1>
          <p className="mt-4 font-sans text-stone">{profile.description}</p>
          <p className="mt-2 font-sans text-ink">{profile.personality}</p>
        </section>

        <h2 className="mb-6 font-serif text-xl text-ink">Your top 3 matches</h2>

        <ul className="space-y-8">
          {perfumes.map((p, i) => (
            <li
              key={p.id ?? `${p.name}-${p.brand}`}
              className="animate-slide-up rounded-sm border border-sand bg-white p-6 shadow-sm"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex justify-between gap-4">
                <div>
                  <p className="font-serif text-lg text-ink">{p.name}</p>
                  <p className="font-sans text-sm text-stone">{p.brand}</p>
                </div>
                <span className="font-serif text-2xl text-sand">
                  {i + 1}
                </span>
              </div>
              <p className="mt-3 font-sans text-sm text-ink">
                <span className="text-stone">Notes: </span>
                {p.main_notes.join(", ")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-sans text-xs text-stone">
                <span>Best for: {p.best_occasion}</span>
                <span>·</span>
                <span>Season: {p.season}</span>
                <span>·</span>
                <span>Intensity: {p.intensity}</span>
              </div>
              <p className="mt-4 font-sans text-sm italic text-ink">
                Why this suits you: {p.matchReason}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/quiz"
            className="inline-block rounded-sm bg-ink px-6 py-3 font-sans text-sm font-medium text-cream hover:bg-charcoal"
          >
            Retake quiz
          </Link>
          <button
            type="button"
            onClick={handleShare}
            className="rounded-sm border border-charcoal bg-transparent px-6 py-3 font-sans text-sm font-medium text-ink hover:bg-sand"
          >
            Share result
          </button>
        </div>
      </div>
    </main>
  );
}
