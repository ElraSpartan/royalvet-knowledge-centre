"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { safeNextPath } from "@/lib/catalog";
import { isJobRole, isMarket, normalizeLocale } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireUser, setLocaleCookie } from "@/lib/session";

export async function setMarket(formData: FormData) {
  const user = await requireUser();
  const market = String(formData.get("market") ?? "");
  if (!isMarket(market)) redirect(user.jobRole ? "/modules" : "/market");
  await prisma.user.update({ where: { id: user.id }, data: { market } });
  revalidatePath("/", "layout");
  redirect(user.jobRole ? "/modules" : "/role");
}

export async function setRole(formData: FormData) {
  const user = await requireUser();
  if (!user.market) redirect("/market");
  const jobRole = String(formData.get("role") ?? "");
  if (!isJobRole(jobRole)) redirect("/role");
  await prisma.user.update({ where: { id: user.id }, data: { jobRole } });
  revalidatePath("/", "layout");
  redirect("/modules");
}

export async function setLocale(formData: FormData) {
  const locale = normalizeLocale(String(formData.get("locale") ?? ""));
  const user = await getSessionUser();
  if (user) {
    await prisma.user.update({ where: { id: user.id }, data: { locale } });
  }
  await setLocaleCookie(locale);

  const referer = (await headers()).get("referer");
  let nextPath = "/";
  if (referer) {
    try {
      const url = new URL(referer);
      nextPath = safeNextPath(`${url.pathname}${url.search}`);
    } catch {
      nextPath = "/";
    }
  }
  revalidatePath("/", "layout");
  redirect(nextPath);
}
