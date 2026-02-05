# Signature Scent — Find Your Perfume

A modern, minimal website that helps users discover their signature perfume through a short questionnaire. Built with **Next.js**, **Tailwind CSS**, and a static JSON perfume dataset.

## Features

- **Landing page** — Clean, luxury aesthetic with a clear CTA to start the quiz
- **Quiz (7 questions)** — Scent types, occasion, vibe, sweetness, gender, season, intensity
- **Results** — Signature scent profile + top 3 perfume recommendations with “why this suits you”
- **Rule-based scoring** — Scent families and filters (occasion, sweetness, gender) drive matching
- **No auth or APIs** — All state is local; data is from `data/perfumes.json`

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18
- **Styling:** Tailwind CSS
- **State:** React state + `sessionStorage` for passing quiz answers to results
- **Data:** Static JSON (30 perfumes) in `data/perfumes.json`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use “Start the Quiz” → answer the questions → view your results. “Retake quiz” and “Share result” are on the result page.

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout, fonts, metadata
│   ├── page.tsx        # Landing page
│   ├── quiz/page.tsx   # Questionnaire (client)
│   └── result/page.tsx # Results (reads sessionStorage, runs logic)
├── components/
│   ├── ProgressBar.tsx # Quiz progress
│   └── ScentIcon.tsx   # Icons for scent families
├── data/
│   └── perfumes.json   # 30 perfumes (name, brand, notes, occasion, etc.)
└── lib/
    ├── types.ts        # QuizAnswers, Perfume, ScentFamily, etc.
    └── quizLogic.ts    # Scoring, profile, getTopPerfumes()
```

## Quiz Logic (high level)

- Each selected **scent type** adds points to that family; **vibe** adds bonus to related families.
- **Top 1–2 scent families** become the “signature profile.”
- **Perfumes** are scored by: family match, occasion, sweetness tolerance, gender. Optional season/intensity add small bonuses.
- **Top 3** perfumes are returned with a short “why this suits you” line.

## Perfume Dataset

Each perfume in `data/perfumes.json` includes:

- `name`, `brand`, `scent_families`, `main_notes`
- `gender`, `best_occasion`, `season`
- `sweetness_level` (1–5), `intensity`, `budget`

You can extend the list or adjust fields; update `lib/types.ts` and `lib/quizLogic.ts` if you add new fields used in scoring.

## Build

```bash
npm run build
npm start
```

---

No authentication, payment, or external APIs. All content is original (no copyrighted text).
