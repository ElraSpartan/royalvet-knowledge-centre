import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthFallback } from "@/components/fallbacks";
import { homePath } from "@/lib/catalog";
import { getSessionUser } from "@/lib/session";

export default function HomePage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <HomeRedirect />
    </Suspense>
  );
}

async function HomeRedirect() {
  const user = await getSessionUser();
  redirect(user ? homePath(user) : "/sign-in");
  return null;
}
