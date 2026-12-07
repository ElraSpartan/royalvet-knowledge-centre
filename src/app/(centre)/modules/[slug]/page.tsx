import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { PageFallback } from "@/components/fallbacks";
import { SubmitButton } from "@/components/submit-button";
import { CategoryPill, SampleBadge, primaryButtonClass, secondaryButtonClass } from "@/components/ui";
import { formatMessage, getMessages } from "@/i18n";
import { libraryHref, parseLibraryFilters } from "@/lib/catalog";
import { categoryLabel, formatDate } from "@/lib/labels";
import { getModuleBySlug, progressMap } from "@/lib/modules";
import { requireUser } from "@/lib/session";
import { setProgress } from "@/server/progress-actions";

export const metadata = { title: "Training module" };

export default function ModulePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PageFallback />}>
      <ModuleScreen params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ModuleScreen({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  if (!user.market) redirect("/market");
  if (!user.jobRole) redirect("/role");
  const { slug } = await params;
  const mod = await getModuleBySlug(slug);
  if (!mod) notFound();
  const messages = getMessages(user.locale);
  const filters = parseLibraryFilters(await searchParams);
  const back = libraryHref(filters);
  const inTrack = mod.markets.includes(user.market) && mod.roles.includes(user.jobRole);

  if (!inTrack) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl text-navy">{messages.outsideTrackTitle}</h1>
        <p className="mt-3 text-base leading-7 text-muted">{messages.outsideTrackBody}</p>
        <Link href="/modules" className="mt-6 inline-flex font-semibold text-royal underline">
          {messages.backToLibrary}
        </Link>
      </div>
    );
  }

  const completedAt = (await progressMap(user.id)).get(mod.id);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={back} className="text-sm font-semibold text-royal underline decoration-royal/30 underline-offset-2">
        {messages.backToLibrary}
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CategoryPill category={mod.category} label={categoryLabel(messages, mod.category)} />
        {mod.isSample ? <SampleBadge label={messages.sample} /> : null}
      </div>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-navy sm:text-5xl">{mod.title}</h1>
      <p className="mt-4 text-lg leading-8 text-ink">{mod.description}</p>
      <p className="mt-3 text-sm font-semibold text-muted">
        {messages.duration}: {formatMessage(messages.minutes, { count: mod.durationMinutes })}
      </p>
      {user.locale === "fr" ? <p className="mt-3 text-sm text-muted">{messages.frenchContentNote}</p> : null}
      {mod.isSample ? (
        <p className="mt-4 rounded-2xl border border-[#d7c08a] bg-[#fbf6ea] px-4 py-3 text-sm leading-6 text-[#5c4310]">
          {messages.sampleBanner}
        </p>
      ) : null}

      <nav aria-label={messages.contents} className="mt-8 rounded-2xl bg-white p-4 ring-1 ring-line">
        <h2 className="text-sm font-semibold text-navy">{messages.contents}</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
          {mod.sections.map((section, index) => (
            <li key={section.heading}>
              <a href={`#section-${index}`} className="text-royal underline decoration-royal/30 underline-offset-2">
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-8 space-y-8">
        {mod.sections.map((section, index) => (
          <section key={section.heading} id={`section-${index}`} className="scroll-mt-28">
            <h2 className="font-serif text-2xl text-navy">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-ink">
              {section.body.split(/\n\n+/).map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {mod.videoUrl || mod.pdfUrl ? (
        <section className="mt-10">
          <h2 className="font-serif text-2xl text-navy">{messages.resources}</h2>
          <ul className="mt-3 space-y-2">
            {mod.videoUrl ? (
              <li>
                <a href={mod.videoUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-royal underline">
                  {messages.sampleVideo}
                  <span className="sr-only"> ({messages.opensNewTab})</span>
                </a>
              </li>
            ) : null}
            {mod.pdfUrl ? (
              <li>
                <a href={mod.pdfUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-royal underline">
                  {messages.samplePdf}
                  <span className="sr-only"> ({messages.opensNewTab})</span>
                </a>
              </li>
            ) : null}
          </ul>
        </section>
      ) : null}

      <form action={setProgress} className="mt-10 rounded-3xl bg-white p-5 ring-1 ring-line">
        <input type="hidden" name="moduleId" value={mod.id} />
        <input type="hidden" name="completed" value={completedAt ? "0" : "1"} />
        {completedAt ? (
          <p className="mb-3 text-sm font-semibold text-[#0c5c4e]">
            {formatMessage(messages.completedOn, {
              date: formatDate(user.locale, user.market, completedAt),
            })}
          </p>
        ) : null}
        <SubmitButton
          className={completedAt ? secondaryButtonClass : primaryButtonClass}
          pendingLabel={messages.saving}
        >
          <span data-testid="mark-complete">{completedAt ? messages.markIncomplete : messages.markComplete}</span>
        </SubmitButton>
      </form>
    </article>
  );
}
