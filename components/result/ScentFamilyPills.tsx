"use client";

import { ScentIcon } from "@/components/ScentIcon";
import type { ScentFamily } from "@/lib/types";

interface ScentFamilyPillsProps {
  dominant: ScentFamily;
  secondary?: ScentFamily | null;
  className?: string;
}

export function ScentFamilyPills({
  dominant,
  secondary,
  className = "",
}: ScentFamilyPillsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <span
        className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-2.5 font-sans text-caption font-medium uppercase tracking-[0.2em] text-accent ring-2 ring-accent/30"
        aria-label={`Dominant: ${dominant}`}
      >
        <ScentIcon family={dominant} className="text-xl" />
        {dominant}
      </span>
      {secondary && (
        <>
          <span className="text-offwhite/50" aria-hidden>+</span>
          <span
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-charcoal/70 px-4 py-2.5 font-sans text-caption font-medium uppercase tracking-[0.2em] text-offwhite/80"
            aria-label={`Secondary: ${secondary}`}
          >
            <ScentIcon family={secondary} className="text-xl" />
            {secondary}
          </span>
        </>
      )}
    </div>
  );
}
