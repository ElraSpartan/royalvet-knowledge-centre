"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseStringList } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function setProgress(formData: FormData) {
  const user = await requireUser();
  if (!user.market || !user.jobRole) redirect("/market");

  const moduleId = String(formData.get("moduleId") ?? "");
  const completed = formData.get("completed") === "1";
  const row = await prisma.module.findUnique({ where: { id: moduleId } });
  if (!row) redirect("/modules");

  const markets = parseStringList(row.markets);
  const roles = parseStringList(row.roles);
  if (!markets.includes(user.market) || !roles.includes(user.jobRole)) {
    redirect("/modules");
  }

  if (completed) {
    await prisma.progress.upsert({
      where: { userId_moduleId: { userId: user.id, moduleId } },
      create: { userId: user.id, moduleId },
      update: { completedAt: new Date() },
    });
  } else {
    await prisma.progress.deleteMany({ where: { userId: user.id, moduleId } });
  }

  revalidatePath("/modules");
  revalidatePath(`/modules/${row.slug}`);
}
