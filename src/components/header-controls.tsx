import Link from "next/link";
import type { Messages } from "@/i18n/en";
import { marketLabel, roleLabel } from "@/lib/labels";
import type { SessionUser } from "@/lib/session";
import { signOut } from "@/server/auth-actions";
import { setLocale } from "@/server/preference-actions";
import { MobileMenu } from "./mobile-menu";
import { quietButtonClass } from "./ui";

export function HeaderControls({ user, messages }: { user: SessionUser; messages: Messages }) {
  const market = user.market ? marketLabel(messages, user.market) : messages.chooseMarket;
  const role = user.jobRole ? roleLabel(messages, user.jobRole) : messages.chooseRole;

  return (
    <>
      <div className="hidden items-center gap-2 md:flex">
        <TrackLink href="/market" kicker={messages.marketLabel} value={market} label={messages.changeMarket} />
        {user.market ? (
          <TrackLink href="/role" kicker={messages.roleLabel} value={role} label={messages.changeRole} />
        ) : null}
        <LocaleForm messages={messages} locale={user.locale} />
        {user.isAdmin ? (
          <Link href="/admin" className="px-2 text-sm font-semibold text-royal underline decoration-royal/30 underline-offset-2">
            {messages.admin}
          </Link>
        ) : null}
        <span className="hidden max-w-36 truncate text-sm text-muted lg:inline">{user.name}</span>
        <form action={signOut}>
          <button type="submit" className={quietButtonClass}>
            {messages.signOut}
          </button>
        </form>
      </div>
      <MobileMenu label={messages.menu}>
        <p className="px-1 text-sm text-muted">{user.name}</p>
        <div className="mt-3 grid gap-2">
          {user.market && user.jobRole ? (
            <Link href="/modules" className="rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-white">
              {messages.libraryTitle}
            </Link>
          ) : null}
          <TrackLink href="/market" kicker={messages.marketLabel} value={market} label={messages.changeMarket} />
          {user.market ? (
            <TrackLink href="/role" kicker={messages.roleLabel} value={role} label={messages.changeRole} />
          ) : null}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <LocaleForm messages={messages} locale={user.locale} />
          {user.isAdmin ? (
            <Link href="/admin" className="text-sm font-semibold text-royal">
              {messages.admin}
            </Link>
          ) : null}
        </div>
        <form action={signOut} className="mt-2">
          <button type="submit" className={`${quietButtonClass} w-full justify-start`}>
            {messages.signOut}
          </button>
        </form>
      </MobileMenu>
    </>
  );
}

function TrackLink({
  href,
  kicker,
  value,
  label,
}: {
  href: "/market" | "/role";
  kicker: string;
  value: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${label}: ${value}`}
      className="rounded-full bg-white px-3 py-1.5 ring-1 ring-line hover:ring-royal"
    >
      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">{kicker}</span>
      <span className="block text-sm font-semibold text-navy">{value}</span>
    </Link>
  );
}

function LocaleForm({ messages, locale }: { messages: Messages; locale: "en" | "fr" }) {
  return (
    <form action={setLocale} className="inline-flex rounded-full bg-white p-1 ring-1 ring-line" aria-label={messages.language}>
      <button
        type="submit"
        name="locale"
        value="en"
        aria-label={messages.english}
        aria-pressed={locale === "en"}
        className={`min-h-8 rounded-full px-2.5 text-xs font-bold ${locale === "en" ? "bg-navy text-cream" : "text-navy"}`}
      >
        EN
      </button>
      <button
        type="submit"
        name="locale"
        value="fr"
        aria-label={messages.french}
        aria-pressed={locale === "fr"}
        className={`min-h-8 rounded-full px-2.5 text-xs font-bold ${locale === "fr" ? "bg-navy text-cream" : "text-navy"}`}
      >
        FR
      </button>
    </form>
  );
}
