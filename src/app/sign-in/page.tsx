import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { AuthFallback } from "@/components/fallbacks";
import { SignInForm } from "@/components/sign-in-form";
import { getMessages } from "@/i18n";
import { homePath } from "@/lib/catalog";
import { signInDemoAccounts } from "@/lib/env";
import { getRequestLocale, getSessionUser } from "@/lib/session";

export const metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <SignInScreen />
    </Suspense>
  );
}

async function SignInScreen() {
  const user = await getSessionUser();
  if (user) redirect(homePath(user));
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  return (
    <AuthShell messages={messages} locale={locale} title={messages.signIn}>
      <SignInForm messages={messages} demoAccounts={signInDemoAccounts()} />
    </AuthShell>
  );
}
