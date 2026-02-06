"use client";

import type { Perfume } from "@/lib/types";

interface PerfumeCardProps {
  perfume: Perfume & { matchReason: string };
  rank: number;
}

export function PerfumeCard({ perfume, rank }: PerfumeCardProps) {
  return (
    <article
      className="group overflow-hidden rounded-3xl border border-white/10 bg-charcoal/70 p-6 shadow-card transition-all duration-300 ease-out backdrop-blur-xl hover:shadow-cardHover"
      style={{ animationDelay: `${rank * 80}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-serif text-headline text-offwhite">{perfume.name}</p>
          <p className="mt-1 font-sans text-caption uppercase tracking-[0.25em] text-offwhite/50">
            {perfume.brand}
          </p>
        </div>
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/15 font-serif text-lg font-medium text-accent"
          aria-hidden
        >
          {rank}
        </span>
      </div>
      <p className="mt-4 font-sans text-body text-offwhite/80">
        <span className="text-offwhite/50">Notes: </span>
        {perfume.main_notes.join(", ")}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-sans text-caption text-offwhite/55">
        <span>Best for {perfume.best_occasion}</span>
        <span aria-hidden>·</span>
        <span>{perfume.season}</span>
        <span aria-hidden>·</span>
        <span>{perfume.intensity}</span>
      </div>
      <div className="mt-5 border-t border-white/10 pt-5">
        <p className="font-sans text-body text-offwhite/85 italic">
          Why this suits you: {perfume.matchReason}
        </p>
        <div className="mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:max-h-24 group-hover:opacity-100">
          <p className="font-sans text-caption text-offwhite/60">
            Best worn for {perfume.best_occasion} moments. Hover to linger.
          </p>
        </div>
      </div>
    </article>
  );
}
