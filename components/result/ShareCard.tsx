"use client";

import { ScentFamilyPills } from "./ScentFamilyPills";
import type { SignatureProfile } from "@/lib/types";

interface ShareCardProps {
  profile: SignatureProfile;
  className?: string;
}

export function ShareCard({ profile, className = "" }: ShareCardProps) {
  return (
    <div
      className={`glass-panel rounded-2xl p-8 ${className}`}
      style={{ maxWidth: "400px" }}
    >
      <p className="font-sans text-overline uppercase tracking-[0.3em] text-offwhite/60">
        My signature scent
      </p>
      <ScentFamilyPills
        dominant={profile.dominantFamily}
        secondary={profile.secondaryFamily}
        className="mt-4"
      />
      <p className="mt-5 font-serif text-headline text-offwhite capitalize">
        {profile.dominantFamily}
        {profile.secondaryFamily && (
          <span className="text-offwhite/60"> + {profile.secondaryFamily}</span>
        )}
      </p>
      <p className="mt-3 font-sans text-caption text-offwhite/70">
        {profile.personality}
      </p>
      <p className="mt-6 font-sans text-caption text-offwhite/50">
        Find yours at Signature Scent
      </p>
    </div>
  );
}
