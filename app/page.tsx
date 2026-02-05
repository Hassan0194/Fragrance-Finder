import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="font-serif text-4xl font-medium tracking-tight text-ink animate-fade-in sm:text-5xl md:text-6xl">
          Find Your Signature Scent
        </h1>
        <p className="mt-6 max-w-md font-sans text-lg text-stone animate-slide-up [animation-delay:100ms] sm:text-xl">
          A short quiz to discover perfumes that match your style—floral, fresh, woody, or bold.
        </p>
        <Link
          href="/quiz"
          className="mt-10 inline-block rounded-sm bg-ink px-8 py-4 font-sans text-sm font-medium uppercase tracking-widest text-cream transition-all hover:bg-charcoal animate-slide-up [animation-delay:200ms]"
        >
          Start the Quiz
        </Link>
        <p className="mt-16 font-sans text-sm text-stone">
          No account needed · Takes about 2 minutes
        </p>
      </div>
    </main>
  );
}
