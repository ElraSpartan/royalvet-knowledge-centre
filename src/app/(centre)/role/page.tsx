import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ChoiceButton } from "@/components/choice-button";
import { PageFallback } from "@/components/fallbacks";
import { formatMessage, getMessages } from "@/i18n";
import { cx } from "@/lib/cx";
import { requireUser } from "@/lib/session";
import { setRole } from "@/server/preference-actions";

export const metadata = { title: "Choose a role" };

const roles = [
  { value: "VET_TECH", testId: "role-vet", mark: "VT" },
  { value: "RECEPTIONIST", testId: "role-reception", mark: "R" },
  { value: "ASSISTANT", testId: "role-assistant", mark: "AT" },
] as const;

export default function RolePage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <RoleScreen />
    </Suspense>
  );
}

async function RoleScreen() {
  const user = await requireUser();
  if (!user.market) redirect("/market");
  const messages = getMessages(user.locale);
  const switching = Boolean(user.jobRole);
  const copy = {
    VET_TECH: { title: messages.vetTech, body: messages.vetTechBody },
    RECEPTIONIST: { title: messages.receptionist, body: messages.receptionistBody },
    ASSISTANT: { title: messages.assistant, body: messages.assistantBody },
  };
  const card =
    "flex h-full min-h-72 w-full flex-col rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-line transition hover:ring-royal disabled:opacity-70";

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">{messages.roleKicker}</p>
      <h1 className="mt-2 font-serif text-4xl text-navy sm:text-5xl">
        {switching ? messages.roleSwitchTitle : messages.roleTitle}
      </h1>
      <p className="mt-3 text-sm font-semibold text-navy">{formatMessage(messages.welcome, { name: user.name })}</p>
      <p className="mt-2 max-w-2xl text-base leading-7 text-muted">
        {switching ? messages.roleSwitchBody : messages.roleBody}
      </p>
      <form action={setRole} className="mt-8 grid gap-4 lg:grid-cols-3">
        {roles.map((role) => {
          const selected = user.jobRole === role.value;
          return (
            <ChoiceButton
              key={role.value}
              name="role"
              value={role.value}
              pressed={selected}
              testId={role.testId}
              className={cx(card, selected && "ring-2 ring-[#7a5416]")}
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3e6c8] font-serif text-xl text-navy">
                {role.mark}
              </span>
              <span className="mt-5 font-serif text-2xl leading-tight text-navy">{copy[role.value].title}</span>
              <span className="mt-3 block flex-1 text-sm leading-6 text-muted">{copy[role.value].body}</span>
              <span className="mt-6 text-sm font-bold text-royal">{selected ? messages.currentChoice : messages.continue}</span>
            </ChoiceButton>
          );
        })}
      </form>
    </div>
  );
}
