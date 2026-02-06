"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, type MouseEvent } from "react";

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeInOut", delay },
  }),
};

export default function HomePage() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMagnetic = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.15, y: y * 0.15 });
  };

  const resetMagnetic = () => setOffset({ x: 0, y: 0 });

  return (
    <>
      <div className="grain" aria-hidden />
      <main className="relative min-h-screen overflow-hidden cinematic-bg">
        <div className="hero-blob hero-blob-1" aria-hidden />
        <div className="hero-blob hero-blob-2" aria-hidden />
        <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
          <motion.p
            className="font-sans text-overline uppercase tracking-[0.35em] text-accent"
            animate={heroVariants.show(0.1)}
            variants={heroVariants}
          >
            Signature Scent
          </motion.p>
          <motion.h1
            className="mt-4 font-serif text-display-lg font-medium tracking-tight text-offwhite"
            animate={heroVariants.show(0.2)}
            variants={heroVariants}
          >
            Find the fragrance that feels like midnight.
          </motion.h1>
          <motion.p
            className="mt-8 max-w-xl font-sans text-body-lg text-offwhite/70 leading-relaxed"
            animate={heroVariants.show(0.35)}
            variants={heroVariants}
          >
            A short, cinematic ritual reveals your scent identity and three perfumes
            chosen for how you want the night to remember you.
          </motion.p>
          <motion.div
            animate={heroVariants.show(0.5)}
            variants={heroVariants}
          >
            <Link
              href="/quiz"
              onMouseMove={handleMagnetic}
              onMouseLeave={resetMagnetic}
              style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
              className="mt-12 inline-flex items-center gap-3 rounded-full bg-accent px-10 py-4 font-sans text-sm font-medium uppercase tracking-[0.3em] text-obsidian shadow-card transition-all duration-300 hover:bg-accent/70 hover:shadow-cardHover btn-press"
            >
              Begin the Ritual
            </Link>
          </motion.div>
          <motion.p
            className="mt-16 font-sans text-caption text-offwhite/50"
            animate={heroVariants.show(0.65)}
            variants={heroVariants}
          >
            No account · About 2 minutes · 100+ perfumes
          </motion.p>
        </div>
      </main>
    </>
  );
}
