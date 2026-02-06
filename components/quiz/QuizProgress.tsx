"use client";

import { motion } from "framer-motion";

interface QuizProgressProps {
  current: number;
  total: number;
  className?: string;
}

export function QuizProgress({ current, total, className = "" }: QuizProgressProps) {
  const percent = total > 0 ? (current / total) * 100 : 0;
  return (
    <div className={`w-full ${className}`}>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-smoke/80"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`Question ${current} of ${total}`}
      >
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </div>
      <p className="mt-3 text-center font-sans text-caption uppercase tracking-wider text-offwhite/60">
        {current} of {total}
      </p>
    </div>
  );
}
