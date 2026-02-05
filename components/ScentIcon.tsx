"use client";

import type { ScentFamily } from "@/lib/types";

const ICONS: Record<ScentFamily, string> = {
  floral: "🌸",
  sweet: "🍬",
  dark: "🌙",
  fresh: "🍃",
  woody: "🪵",
  spicy: "🌶️",
};

interface ScentIconProps {
  family: ScentFamily;
  className?: string;
}

export function ScentIcon({ family, className = "" }: ScentIconProps) {
  return (
    <span className={`inline-block text-2xl ${className}`} aria-hidden>
      {ICONS[family]}
    </span>
  );
}
