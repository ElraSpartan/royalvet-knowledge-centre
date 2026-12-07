"use client";

import Link from "next/link";

export default function CentreError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl py-8">
      <h1 className="font-serif text-4xl text-navy">Something went wrong</h1>
      <p className="mt-3 text-muted">Un problème est survenu. The page could not be loaded.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold text-cream"
        >
          Try again / Réessayer
        </button>
        <Link href="/modules" className="inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold text-royal">
          Modules
        </Link>
      </div>
    </div>
  );
}
