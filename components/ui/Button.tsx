"use client";

import { type ReactNode, type ButtonHTMLAttributes } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

interface ButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {}

interface LinkButtonProps extends BaseProps {
  href: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-obsidian hover:bg-accent/70 focus-visible:ring-accent shadow-soft",
  secondary:
    "border border-smoke bg-transparent text-offwhite hover:border-accent/70 hover:text-accent/70 focus-visible:ring-accent",
  ghost:
    "bg-transparent text-offwhite hover:text-accent/70 focus-visible:ring-accent",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:opacity-50 disabled:pointer-events-none btn-press";

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  children,
  href,
  variant = "primary",
  className = "",
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
