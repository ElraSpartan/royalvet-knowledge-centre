import {
  CATEGORIES,
  type Category,
  isCategory,
  type ModuleSection,
} from "./constants";

export type LibraryModule = {
  title: string;
  description: string;
  category: string;
  markets: string[];
  roles: string[];
  sections: ModuleSection[];
};

export function slugify(title: string) {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "module";
}

export function parseStringList(value: string): string[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) {
      return parsed;
    }
  } catch {
    return [];
  }
  return [];
}

export function parseSections(value: string): ModuleSection[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const record = item as Record<string, unknown>;
      const heading = typeof record.heading === "string" ? record.heading : "";
      const body = typeof record.body === "string" ? record.body : "";
      if (!heading || !body) return [];
      return [{ heading, body }];
    });
  } catch {
    return [];
  }
}

export function homePath(user: { market: string | null; jobRole: string | null }) {
  if (!user.market) return "/market";
  if (!user.jobRole) return "/role";
  return "/modules";
}

export function safeNextPath(value: string, fallback = "/") {
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  if (value.includes("\\") || value.includes("://")) return fallback;
  if (/%2f|%5c/i.test(value)) return fallback;
  return value;
}

export function filterModules<T extends LibraryModule>(
  modules: T[],
  filters: { market: string; role: string; q?: string; category?: string },
) {
  const query = filters.q?.trim().toLowerCase() ?? "";
  return modules
    .filter((mod) => mod.markets.includes(filters.market) && mod.roles.includes(filters.role))
    .filter((mod) => (filters.category ? mod.category === filters.category : true))
    .filter((mod) => {
      if (!query) return true;
      const haystack = [
        mod.title,
        mod.description,
        ...mod.sections.flatMap((section) => [section.heading, section.body]),
      ]
        .join("\n")
        .toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => {
      const left = CATEGORIES.indexOf(a.category as Category);
      const right = CATEGORIES.indexOf(b.category as Category);
      const leftOrder = left === -1 ? 99 : left;
      const rightOrder = right === -1 ? 99 : right;
      if (leftOrder !== rightOrder) return leftOrder - rightOrder;
      return a.title.localeCompare(b.title);
    });
}

export function libraryHref(filters: { q?: string; category?: string; status?: string }) {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.category) params.set("category", filters.category);
  if (filters.status && filters.status !== "all") params.set("status", filters.status);
  const query = params.toString();
  return query ? `/modules?${query}` : "/modules";
}

export function parseLibraryFilters(searchParams: Record<string, string | string[] | undefined>) {
  const rawQuery = searchParams.q;
  const rawCategory = searchParams.category;
  const rawStatus = searchParams.status;
  const q = typeof rawQuery === "string" ? rawQuery : "";
  const category = typeof rawCategory === "string" && isCategory(rawCategory) ? rawCategory : "";
  const status = rawStatus === "todo" || rawStatus === "done" ? rawStatus : "all";
  return { q, category, status };
}

export function optionalHttpUrl(value: string): { ok: true; url: string | null } | { ok: false } {
  const trimmed = value.trim();
  if (!trimmed) return { ok: true, url: null };
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") return { ok: false };
    if (trimmed.length > 500) return { ok: false };
    return { ok: true, url: url.toString() };
  } catch {
    return { ok: false };
  }
}
