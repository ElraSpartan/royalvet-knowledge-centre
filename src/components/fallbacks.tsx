export function AuthFallback() {
  return (
    <div className="grid min-h-full flex-1 lg:grid-cols-2">
      <div className="navy-panel min-h-36" />
      <div className="px-6 py-16">
        <p className="sr-only">Loading… / Chargement…</p>
        <div className="mx-auto h-8 max-w-md animate-pulse rounded bg-line motion-reduce:animate-none" />
      </div>
    </div>
  );
}

export function PageFallback() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <p className="sr-only">Loading… / Chargement…</p>
      <div className="h-4 w-28 animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="h-10 w-72 max-w-full animate-pulse rounded bg-line motion-reduce:animate-none" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-44 rounded-2xl bg-white ring-1 ring-line" />
        <div className="h-44 rounded-2xl bg-white ring-1 ring-line" />
      </div>
    </div>
  );
}
