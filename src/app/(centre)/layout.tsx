import { Suspense } from "react";
import { HeaderControls } from "@/components/header-controls";
import { Logo } from "@/components/logo";
import { getMessages } from "@/i18n";
import { requireUser } from "@/lib/session";

export default function CentreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="sticky top-0 z-30">
        <div className="h-1 bg-[#c6a15b]" />
        <div className="border-b border-line bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Logo href="/" />
            <Suspense
              fallback={
                <div className="h-10 w-48 animate-pulse rounded-full bg-line motion-reduce:animate-none" aria-hidden="true" />
              }
            >
              <HeaderGate />
            </Suspense>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none sm:px-6 sm:py-10">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-semibold text-navy">RoyalVet · Montreal</p>
          <p>Internal training · Formation interne</p>
        </div>
      </footer>
    </div>
  );
}

async function HeaderGate() {
  const user = await requireUser();
  return <HeaderControls user={user} messages={getMessages(user.locale)} />;
}
