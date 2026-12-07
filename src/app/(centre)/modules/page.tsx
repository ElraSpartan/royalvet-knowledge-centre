import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { PageFallback } from "@/components/fallbacks";
import { CategoryPill, SampleBadge, filterPillClass } from "@/components/ui";
import { formatMessage, getMessages } from "@/i18n";
import { CATEGORIES } from "@/lib/constants";
import { filterModules, libraryHref, parseLibraryFilters } from "@/lib/catalog";
import { categoryLabel, marketLabel, roleLabel } from "@/lib/labels";
import { listModules, progressMap } from "@/lib/modules";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Training modules" };

export default function ModulesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PageFallback />}>
      <Library searchParams={searchParams} />
    </Suspense>
  );
}

async function Library({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  if (!user.market) redirect("/market");
  if (!user.jobRole) redirect("/role");
  const messages = getMessages(user.locale);
  const filters = parseLibraryFilters(await searchParams);
  const allModules = await listModules();
  const modules = filterModules(allModules, {
    market: user.market,
    role: user.jobRole,
    q: filters.q,
    category: filters.category,
  });
  const progress = await progressMap(user.id);
  const track = filterModules(allModules, { market: user.market, role: user.jobRole });
  const done = track.filter((mod) => progress.has(mod.id)).length;
  const visible = modules.filter((mod) => {
    const complete = progress.has(mod.id);
    if (filters.status === "done") return complete;
    if (filters.status === "todo") return !complete;
    return true;
  });
  const filtersActive = Boolean(filters.q || filters.category || filters.status !== "all");

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">{messages.libraryKicker}</p>
      <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-4xl text-navy sm:text-5xl">{messages.libraryTitle}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            {marketLabel(messages, user.market)} · {roleLabel(messages, user.jobRole)}. {messages.libraryBody}
          </p>
        </div>
        {user.isAdmin ? (
          <Link href="/admin" className="text-sm font-semibold text-navy underline decoration-gold/30 underline-offset-2">
            {messages.manageLibrary}
          </Link>
        ) : null}
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{messages.librarySampleNote}</p>

      <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-line">
        <div className="flex items-center justify-between gap-4 text-sm font-semibold text-navy">
          <span>{formatMessage(messages.progress, { done, total: track.length })}</span>
          <span>{formatMessage(messages.showing, { count: visible.length })}</span>
        </div>
        <div
          className="mt-3 h-2 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={done}
          aria-valuemin={0}
          aria-valuemax={Math.max(track.length, 1)}
          aria-label={formatMessage(messages.progress, { done, total: track.length })}
        >
          <div
            className="h-full rounded-full bg-[#0e6b5c]"
            style={{ width: `${track.length === 0 ? 0 : (done / track.length) * 100}%` }}
          />
        </div>
      </div>

      <form action="/modules" method="get" className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="q" className="text-sm font-semibold text-ink">
            {messages.searchLabel}
          </label>
          <input
            id="q"
            name="q"
            defaultValue={filters.q}
            placeholder={messages.searchPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-base"
          />
        </div>
        {filters.category ? <input type="hidden" name="category" value={filters.category} /> : null}
        {filters.status !== "all" ? <input type="hidden" name="status" value={filters.status} /> : null}
        <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-gold hover:text-navy">
          {messages.search}
        </button>
        {filtersActive ? (
          <Link href="/modules" className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold text-navy">
            {messages.clearFilters}
          </Link>
        ) : null}
      </form>

      <div className="mt-5">
        <h2 className="text-sm font-semibold text-ink">{messages.category}</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          <Link href={libraryHref({ q: filters.q, status: filters.status })} className={filterPillClass(filters.category === "")} aria-current={filters.category === "" ? "page" : undefined}>
            {messages.allCategories}
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={libraryHref({ q: filters.q, category, status: filters.status })}
              className={filterPillClass(filters.category === category)}
              aria-current={filters.category === category ? "page" : undefined}
            >
              {categoryLabel(messages, category)}
            </Link>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <h2 className="text-sm font-semibold text-ink">{messages.status}</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {(["all", "todo", "done"] as const).map((status) => (
            <Link
              key={status}
              href={libraryHref({
                q: filters.q,
                category: filters.category,
                status,
              })}
              className={filterPillClass(filters.status === status)}
              aria-current={filters.status === status ? "page" : undefined}
            >
              {status === "all" ? messages.statusAll : status === "todo" ? messages.statusTodo : messages.statusDone}
            </Link>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-white px-6 py-12 text-center">
          <h2 className="font-serif text-2xl text-navy">{track.length === 0 ? messages.noModules : messages.noResults}</h2>
          <p className="mt-2 text-sm text-muted">{track.length === 0 ? messages.emptyHint : messages.librarySampleNote}</p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {visible.map((mod) => {
            const complete = progress.has(mod.id);
            const href = `/modules/${mod.slug}${libraryQuery(filters)}`;
            return (
              <li key={mod.id}>
                <article className="relative h-full rounded-3xl bg-white p-5 shadow-sm ring-1 ring-line transition hover:ring-royal">
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryPill category={mod.category} label={categoryLabel(messages, mod.category)} />
                    {mod.isSample ? <SampleBadge label={messages.sample} /> : null}
                    {complete ? (
                      <span className="inline-flex rounded-full bg-[#e5f4f0] px-2 py-0.5 text-xs font-semibold text-[#0c5c4e]">
                        {messages.completedLabel}
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-4 font-serif text-2xl leading-tight text-navy">
                    <Link href={href} className="after:absolute after:inset-0" data-testid="module-card">
                      {mod.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{mod.description}</p>
                  <p className="mt-4 text-sm font-semibold text-ink">
                    {formatMessage(messages.minutes, { count: mod.durationMinutes })}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function libraryQuery(filters: { q: string; category: string; status: string }) {
  const href = libraryHref(filters);
  const query = href.split("?")[1];
  return query ? `?${query}` : "";
}
