"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export function ProgressBar({ current, total, className = "" }: ProgressBarProps) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0;
  return (
    <div className={`w-full ${className}`}>
      <div className="h-1 w-full overflow-hidden rounded-full bg-smoke">
        <div
          className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-center font-sans text-sm text-offwhite/60">
        Question {current} of {total}
      </p>
    </div>
  );
}
