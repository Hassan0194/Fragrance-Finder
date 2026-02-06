"use client";

import type { Occasion } from "@/lib/types";

const OCCASIONS: { value: Occasion; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "date", label: "Date" },
  { value: "night", label: "Night" },
  { value: "special", label: "Special" },
];

interface OccasionSwitcherProps {
  value: Occasion;
  onChange: (occasion: Occasion) => void;
  className?: string;
}

export function OccasionSwitcher({
  value,
  onChange,
  className = "",
}: OccasionSwitcherProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <span className="w-full font-sans text-caption text-offwhite/60 sm:w-auto">
        Show recommendations for:
      </span>
      {OCCASIONS.map(({ value: v, label }) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={`
            rounded-full border-2 px-4 py-2 font-sans text-caption font-medium transition-all
            ${
              value === v
                ? "border-accent bg-accent/10 text-accent ring-2 ring-accent/20"
                : "border-white/10 bg-charcoal/60 text-offwhite/80 hover:border-accent/70 hover:text-accent/70"
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
