"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { optionalHttpUrl } from "@/lib/catalog";
import {
  isCategory,
  isJobRole,
  isMarket,
  type JobRole,
  type Market,
} from "@/lib/constants";
import { uniqueSlug } from "@/lib/modules";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export type ModuleActionState = { error?: string };

async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) redirect("/sign-in");
  if (!user.isAdmin) return null;
  return user;
}

function readSections(formData: FormData) {
  const headings = formData.getAll("sectionHeading").map(String);
  const bodies = formData.getAll("sectionBody").map(String);
  const count = Math.max(headings.length, bodies.length);
  const sections: { heading: string; body: string }[] = [];
  for (let index = 0; index < count; index += 1) {
    const heading = (headings[index] ?? "").trim();
    const body = (bodies[index] ?? "").trim();
    if (!heading && !body) continue;
    sections.push({ heading, body });
  }
  return sections;
}

export async function saveModule(
  _previous: ModuleActionState,
  formData: FormData,
): Promise<ModuleActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "unauthorized" };

  const id = String(formData.get("id") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const duration = Number(formData.get("durationMinutes"));
  const video = optionalHttpUrl(String(formData.get("videoUrl") ?? ""));
  const pdf = optionalHttpUrl(String(formData.get("pdfUrl") ?? ""));
  const markets = formData.getAll("markets").map(String).filter(isMarket);
  const roles = formData.getAll("roles").map(String).filter(isJobRole);
  const sections = readSections(formData);
  const isSample = formData.get("isSample") === "on";

  if (title.length < 3 || title.length > 140) return { error: "title" };
  if (description.length < 10 || description.length > 2000) return { error: "description" };
  if (!isCategory(category)) return { error: "category" };
  if (!Number.isInteger(duration) || duration < 5 || duration > 240) return { error: "duration" };
  if (!video.ok || !pdf.ok) return { error: "url" };
  if (markets.length < 1) return { error: "markets" };
  if (roles.length < 1) return { error: "roles" };
  if (
    sections.length < 1 ||
    sections.length > 12 ||
    sections.some(
      (section) =>
        section.heading.length < 2 ||
        section.heading.length > 160 ||
        section.body.length < 10 ||
        section.body.length > 8000,
    )
  ) {
    return { error: "sections" };
  }

  const data = {
    title,
    description,
    category,
    durationMinutes: duration,
    videoUrl: video.url,
    pdfUrl: pdf.url,
    isSample,
    markets: JSON.stringify(markets satisfies Market[]),
    roles: JSON.stringify(roles satisfies JobRole[]),
    sections: JSON.stringify(sections),
  };

  if (id) {
    const existing = await prisma.module.findUnique({ where: { id } });
    if (!existing) return { error: "generic" };
    await prisma.module.update({ where: { id }, data });
  } else {
    const slug = await uniqueSlug(title);
    await prisma.module.create({ data: { ...data, slug } });
  }

  revalidatePath("/admin");
  revalidatePath("/modules");
  redirect("/admin?saved=1");
}

export async function deleteModule(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) redirect("/modules");
  const id = String(formData.get("id") ?? "");
  if (id) {
    await prisma.module.deleteMany({ where: { id } });
  }
  revalidatePath("/admin");
  revalidatePath("/modules");
  redirect("/admin?deleted=1");
}
