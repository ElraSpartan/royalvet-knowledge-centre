import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 py-16">
      <Logo />
      <h1 className="mt-8 font-serif text-4xl text-navy">Page not found</h1>
      <p className="mt-3 text-muted">Page introuvable. That page is not in the knowledge centre.</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold text-cream"
      >
        Royal Vet
      </Link>
    </main>
  );
}
