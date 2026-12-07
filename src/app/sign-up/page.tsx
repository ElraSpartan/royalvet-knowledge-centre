import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { AuthFallback } from "@/components/fallbacks";
import { SignUpForm } from "@/components/sign-up-form";
import { getMessages } from "@/i18n";
import { homePath } from "@/lib/catalog";
import { getRequestLocale, getSessionUser } from "@/lib/session";

export const metadata = { title: "Create an account" };

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <SignUpScreen />
    </Suspense>
  );
}

async function SignUpScreen() {
  const user = await getSessionUser();
  if (user) redirect(homePath(user));
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  return (
    <AuthShell messages={messages} locale={locale} title={messages.signUp}>
      <SignUpForm messages={messages} />
    </AuthShell>
  );
}
