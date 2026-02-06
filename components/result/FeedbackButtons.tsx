"use client";

import { useState } from "react";

export function FeedbackButtons() {
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  if (feedback !== null) {
    return (
      <p className="font-sans text-caption text-offwhite/70">
        {feedback === "yes"
          ? "Thank you — we’re glad it matched."
          : "Thanks for the feedback. We’ll keep improving."}
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 font-sans text-caption text-offwhite/60">
        Did this match your taste?
      </span>
      <button
        type="button"
        onClick={() => setFeedback("yes")}
        className="rounded-full border border-white/10 bg-charcoal/60 px-4 py-2 font-sans text-caption text-offwhite transition-all hover:border-accent/70 hover:text-accent/70"
      >
        Yes
      </button>
      <button
        type="button"
        onClick={() => setFeedback("no")}
        className="rounded-full border border-white/10 bg-charcoal/60 px-4 py-2 font-sans text-caption text-offwhite transition-all hover:border-accent/70 hover:text-accent/70"
      >
        Not quite
      </button>
    </div>
  );
}
