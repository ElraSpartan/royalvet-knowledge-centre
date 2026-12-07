"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { Messages } from "@/i18n/en";
import { errorText } from "@/lib/labels";
import { signUp, type AuthState } from "@/server/auth-actions";
import { SubmitButton } from "./submit-button";
import { fieldClass, labelClass, primaryButtonClass } from "./ui";

const initialState: AuthState = {};

export function SignUpForm({ messages }: { messages: Messages }) {
  const [state, action] = useActionState(signUp, initialState);
  const error = errorText(messages, state.error);

  return (
    <form action={action} className="space-y-4">
      {error ? (
        <p role="alert" className="rounded-lg border border-danger/30 bg-white px-3 py-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
      <div>
        <label className={labelClass} htmlFor="name">
          {messages.fullName}
        </label>
        <input id="name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass} htmlFor="email">
          {messages.email}
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required spellCheck={false} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass} htmlFor="password">
          {messages.password}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className={fieldClass}
        />
        <p className="mt-1 text-sm text-muted">{messages.passwordHint}</p>
      </div>
      <div>
        <label className={labelClass} htmlFor="confirm">
          {messages.confirmPassword}
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className={fieldClass}
        />
      </div>
      <SubmitButton className={`${primaryButtonClass} w-full`} pendingLabel={messages.creating}>
        {messages.signUp}
      </SubmitButton>
      <p className="text-sm text-muted">
        {messages.haveAccount}{" "}
        <Link href="/sign-in" className="font-semibold text-royal underline decoration-royal/40 underline-offset-2">
          {messages.signIn}
        </Link>
      </p>
    </form>
  );
}
