"use client";

export default function RootError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 py-16">
      <h1 className="font-serif text-4xl text-navy">Something went wrong</h1>
      <p className="mt-3 text-muted">Un problème est survenu. The page could not be loaded.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex min-h-11 w-fit items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold text-cream"
      >
        Try again / Réessayer
      </button>
    </main>
  );
}
