"use client";

import type { RefineFilters } from "@/lib/types";

interface RefineTogglesProps {
  value: RefineFilters;
  onChange: (next: RefineFilters) => void;
  className?: string;
}

const TOGGLES: { key: keyof RefineFilters; label: string }[] = [
  { key: "moreSweet", label: "More sweet" },
  { key: "moreDark", label: "More dark" },
  { key: "fresher", label: "Fresher" },
  { key: "lessIntense", label: "Less intense" },
];

export function RefineToggles({ value, onChange, className = "" }: RefineTogglesProps) {
  const toggle = (key: keyof RefineFilters) => {
    onChange({ ...value, [key]: !value[key] });
  };

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {TOGGLES.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          onClick={() => toggle(key)}
          className={`
            rounded-full border-2 px-4 py-2 font-sans text-caption font-medium transition-all
            ${
              value[key]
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
