import { Suspense } from "react";
import { ChoiceButton } from "@/components/choice-button";
import { PageFallback } from "@/components/fallbacks";
import { MapleLeaf, UsFlag } from "@/components/icons";
import { formatMessage, getMessages } from "@/i18n";
import { cx } from "@/lib/cx";
import { requireUser } from "@/lib/session";
import { setMarket } from "@/server/preference-actions";

export const metadata = { title: "Choose a market" };

export default function MarketPage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <MarketScreen />
    </Suspense>
  );
}

async function MarketScreen() {
  const user = await requireUser();
  const messages = getMessages(user.locale);
  const switching = Boolean(user.market);
  const card =
    "flex h-full min-h-72 w-full flex-col rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-line transition hover:ring-royal disabled:opacity-70 sm:p-8";

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">{messages.marketKicker}</p>
      <h1 className="mt-2 font-serif text-4xl text-navy sm:text-5xl">
        {switching ? messages.marketSwitchTitle : messages.marketTitle}
      </h1>
      <p className="mt-3 text-sm font-semibold text-navy">{formatMessage(messages.welcome, { name: user.name })}</p>
      <p className="mt-2 max-w-2xl text-base leading-7 text-muted">
        {switching ? messages.marketSwitchBody : messages.marketBody}
      </p>
      <form action={setMarket} className="mt-8 grid gap-4 md:grid-cols-2">
        <ChoiceButton
          name="market"
          value="CA"
          pressed={user.market === "CA"}
          testId="market-ca"
          className={cx(card, user.market === "CA" && "ring-2 ring-[#7a5416]")}
        >
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3e6c8] text-[#9b2332]">
            <MapleLeaf className="h-9 w-9" />
          </span>
          <span className="mt-5 font-serif text-3xl text-navy">{messages.canada}</span>
          <span className="mt-3 block flex-1 text-sm leading-6 text-muted">{messages.canadaBody}</span>
          <span className="mt-6 text-sm font-bold text-royal">
            {user.market === "CA" ? messages.currentChoice : messages.continue}
          </span>
        </ChoiceButton>
        <ChoiceButton
          name="market"
          value="US"
          pressed={user.market === "US"}
          testId="market-us"
          className={cx(card, user.market === "US" && "ring-2 ring-[#7a5416]")}
        >
          <span className="inline-flex h-14 w-16 items-center justify-center rounded-2xl bg-white ring-1 ring-line">
            <UsFlag className="h-8 w-12" />
          </span>
          <span className="mt-5 font-serif text-3xl text-navy">{messages.unitedStates}</span>
          <span className="mt-3 block flex-1 text-sm leading-6 text-muted">{messages.usBody}</span>
          <span className="mt-6 text-sm font-bold text-royal">
            {user.market === "US" ? messages.currentChoice : messages.continue}
          </span>
        </ChoiceButton>
      </form>
    </div>
  );
}
