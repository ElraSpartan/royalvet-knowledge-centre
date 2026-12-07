import type { Module } from "@prisma/client";
import { parseSections, parseStringList, slugify } from "./catalog";
import type { ModuleSection } from "./constants";
import { prisma } from "./prisma";

export type ModuleRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  durationMinutes: number;
  sections: ModuleSection[];
  videoUrl: string | null;
  pdfUrl: string | null;
  isSample: boolean;
  markets: string[];
  roles: string[];
  updatedAt: Date;
};

export function hydrateModule(row: Module): ModuleRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    durationMinutes: row.durationMinutes,
    sections: parseSections(row.sections),
    videoUrl: row.videoUrl,
    pdfUrl: row.pdfUrl,
    isSample: row.isSample,
    markets: parseStringList(row.markets),
    roles: parseStringList(row.roles),
    updatedAt: row.updatedAt,
  };
}

export async function listModules() {
  const rows = await prisma.module.findMany({ orderBy: { updatedAt: "desc" } });
  return rows.map(hydrateModule);
}

export async function getModuleBySlug(slug: string) {
  const row = await prisma.module.findUnique({ where: { slug } });
  return row ? hydrateModule(row) : null;
}

export async function getModuleById(id: string) {
  const row = await prisma.module.findUnique({ where: { id } });
  return row ? hydrateModule(row) : null;
}

export async function progressMap(userId: string) {
  const rows = await prisma.progress.findMany({
    where: { userId },
    select: { moduleId: true, completedAt: true },
  });
  return new Map(rows.map((row) => [row.moduleId, row.completedAt]));
}

export async function uniqueSlug(title: string, currentId?: string) {
  const base = slugify(title);
  let slug = base;
  let suffix = 2;
  while (true) {
    const existing = await prisma.module.findUnique({ where: { slug } });
    if (!existing || existing.id === currentId) return slug;
    slug = `${base}-${suffix++}`.slice(0, 90);
  }
}
