"use client";

import { type ReactNode } from "react";

interface QuizCardProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function QuizCard({
  children,
  selected = false,
  onClick,
  className = "",
}: QuizCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        w-full rounded-2xl border p-5 text-left transition-all duration-300 ease-out
        card-hover backdrop-blur-md
        ${
          selected
            ? "border-accent/70 bg-accent/10 text-offwhite shadow-soft ring-2 ring-accent/30"
            : "border-white/10 bg-charcoal/60 text-offwhite/80 hover:border-accent/40 hover:text-offwhite"
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}
