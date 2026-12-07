"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { DEMO_ACCOUNTS } from "@/lib/demo-accounts";
import { errorText } from "@/lib/labels";
import type { Messages } from "@/i18n/en";
import { signIn, type AuthState } from "@/server/auth-actions";
import { fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./ui";
import { SubmitButton } from "./submit-button";

const initialState: AuthState = {};

export function SignInForm({ messages }: { messages: Messages }) {
  const [state, action] = useActionState(signIn, initialState);
  const [prefill, setPrefill] = useState<"learner" | "admin" | null>(null);
  const account = prefill ? DEMO_ACCOUNTS[prefill] : null;
  const error = errorText(messages, state.error);

  return (
    <div>
      <form action={action} className="space-y-4" data-testid="sign-in-form">
        {error ? (
          <p role="alert" className="rounded-lg border border-danger/30 bg-white px-3 py-2 text-sm font-medium text-danger">
            {error}
          </p>
        ) : null}
        <div>
          <label className={labelClass} htmlFor="email">
            {messages.email}
          </label>
          <input
            key={`email-${prefill ?? "empty"}`}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            spellCheck={false}
            defaultValue={account?.email ?? ""}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="password">
            {messages.password}
          </label>
          <input
            key={`password-${prefill ?? "empty"}`}
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            defaultValue={account?.password ?? ""}
            className={fieldClass}
          />
        </div>
        <SubmitButton className={`${primaryButtonClass} w-full`} pendingLabel={messages.signingIn}>
          {messages.signIn}
        </SubmitButton>
      </form>

      <aside
        aria-labelledby="demo-account-heading"
        className="mt-8 rounded-2xl border-2 border-[#c6a15b] bg-[#fbf6ea] p-4"
        data-testid="demo-account"
      >
        <h2 id="demo-account-heading" className="font-serif text-2xl text-navy">
          {messages.demoTitle}
        </h2>
        <p className="mt-1 text-sm leading-6 text-muted">{messages.demoBody}</p>
        <div className="mt-4 grid gap-3">
          <DemoCredential
            title={messages.demoLearner}
            emailLabel={messages.email}
            passwordLabel={messages.password}
            email={DEMO_ACCOUNTS.learner.email}
            password={DEMO_ACCOUNTS.learner.password}
            actionLabel={messages.useAccount}
            onUse={() => setPrefill("learner")}
          />
          <DemoCredential
            title={messages.demoAdmin}
            emailLabel={messages.email}
            passwordLabel={messages.password}
            email={DEMO_ACCOUNTS.admin.email}
            password={DEMO_ACCOUNTS.admin.password}
            actionLabel={messages.useAccount}
            onUse={() => setPrefill("admin")}
          />
        </div>
      </aside>

      <p className="mt-6 text-sm text-muted">
        {messages.needAccount}{" "}
        <Link href="/sign-up" className="font-semibold text-royal underline decoration-royal/40 underline-offset-2">
          {messages.signUp}
        </Link>
      </p>
    </div>
  );
}

function DemoCredential({
  title,
  emailLabel,
  passwordLabel,
  email,
  password,
  actionLabel,
  onUse,
}: {
  title: string;
  emailLabel: string;
  passwordLabel: string;
  email: string;
  password: string;
  actionLabel: string;
  onUse: () => void;
}) {
  return (
    <div className="rounded-xl bg-white/80 p-3 ring-1 ring-[#e4d3a8]">
      <h3 className="text-sm font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-ink">
        <span className="font-semibold">{emailLabel}: </span>
        <span className="font-mono text-sm">{email}</span>
      </p>
      <p className="mt-1 text-sm text-ink">
        <span className="font-semibold">{passwordLabel}: </span>
        <span className="font-mono text-sm">{password}</span>
      </p>
      <button type="button" onClick={onUse} className={`${secondaryButtonClass} mt-3 w-full`}>
        {actionLabel}
      </button>
    </div>
  );
}
