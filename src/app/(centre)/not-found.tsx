import Link from "next/link";

export default function CentreNotFound() {
  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-4xl text-navy">Page not found</h1>
      <p className="mt-3 text-muted">Page introuvable. That page is not in the knowledge centre.</p>
      <Link href="/modules" className="mt-6 inline-flex font-semibold text-royal underline">
        Modules
      </Link>
    </div>
  );
}
