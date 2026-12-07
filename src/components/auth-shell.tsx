import type { Messages } from "@/i18n/en";
import { setLocale } from "@/server/preference-actions";
import { Logo } from "./logo";

export function AuthShell({
  messages,
  locale,
  title,
  children,
}: {
  messages: Messages;
  locale: "en" | "fr";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-full flex-1 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="navy-panel flex flex-col justify-between px-6 py-8 text-cream sm:px-10 lg:px-14 lg:py-12">
        <Logo variant="on-navy" product={messages.brandProduct} />
        <div className="mt-10 max-w-lg lg:mt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f3e6c8]">{messages.heroKicker}</p>
          <p className="mt-3 font-serif text-4xl leading-tight text-cream sm:text-5xl">{messages.heroTitle}</p>
          <p className="mt-4 max-w-md text-base leading-7 text-[#d5deea]">{messages.heroBody}</p>
          <p className="mt-6 border-l-2 border-[#c6a15b] pl-4 text-sm font-semibold text-[#f3e6c8]">{messages.heroStat}</p>
        </div>
        <p className="mt-10 text-sm text-[#d5deea]">{messages.heroLocations}</p>
      </section>
      <section id="main" className="px-6 py-8 sm:px-10 lg:px-12 lg:py-10">
        <div className="mx-auto flex max-w-md items-center justify-between gap-4">
          <h1 className="font-serif text-4xl text-navy">{title}</h1>
          <form action={setLocale} className="inline-flex rounded-full bg-white p-1 ring-1 ring-line" aria-label={messages.language}>
            <LocaleButton locale="en" current={locale} label="EN" name={messages.english} />
            <LocaleButton locale="fr" current={locale} label="FR" name={messages.french} />
          </form>
        </div>
        <div className="mx-auto mt-6 max-w-md">{children}</div>
      </section>
    </div>
  );
}

function LocaleButton({
  locale,
  current,
  label,
  name,
}: {
  locale: "en" | "fr";
  current: "en" | "fr";
  label: string;
  name: string;
}) {
  const active = locale === current;
  return (
    <button
      type="submit"
      name="locale"
      value={locale}
      aria-label={name}
      aria-pressed={active}
      className={`min-h-9 rounded-full px-3 text-sm font-bold ${active ? "bg-navy text-cream" : "text-navy"}`}
    >
      {label}
    </button>
  );
}
