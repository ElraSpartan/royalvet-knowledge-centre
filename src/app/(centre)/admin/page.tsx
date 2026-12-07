import Link from "next/link";
import { Suspense } from "react";
import { PageFallback } from "@/components/fallbacks";
import { DeleteModuleButton } from "@/components/delete-module-button";
import { CategoryPill, SampleBadge, primaryButtonClass } from "@/components/ui";
import { formatMessage, getMessages } from "@/i18n";
import { categoryLabel, formatDate, marketLabel, roleLabel } from "@/lib/labels";
import { listModules } from "@/lib/modules";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Manage modules" };

export default function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PageFallback />}>
      <AdminScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminScreen({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const messages = getMessages(user.locale);
  if (!user.isAdmin) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl text-navy">{messages.forbiddenTitle}</h1>
        <p className="mt-3 text-base leading-7 text-muted">{messages.forbiddenBody}</p>
        <Link href="/modules" className="mt-6 inline-flex font-semibold text-royal underline">
          {messages.backToLibrary}
        </Link>
      </div>
    );
  }

  const params = await searchParams;
  const notice = params.saved === "1" ? messages.saved : params.deleted === "1" ? messages.deleted : null;
  const modules = await listModules();

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-4xl text-navy">{messages.adminTitle}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{messages.adminBody}</p>
        </div>
        <Link href="/admin/modules/new" className={primaryButtonClass}>
          {messages.addModule}
        </Link>
      </div>
      {notice ? (
        <p role="status" className="mt-4 rounded-xl bg-[#e5f4f0] px-4 py-3 text-sm font-semibold text-[#0c5c4e]">
          {notice}
        </p>
      ) : null}
      {modules.length === 0 ? (
        <p className="mt-8 text-muted">{messages.noAdminModules}</p>
      ) : (
        <ul className="mt-8 divide-y divide-line rounded-3xl bg-white px-4 ring-1 ring-line sm:px-6">
          {modules.map((mod) => (
            <li key={mod.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <CategoryPill category={mod.category} label={categoryLabel(messages, mod.category)} />
                  {mod.isSample ? <SampleBadge label={messages.sample} /> : null}
                </div>
                <h2 className="mt-2 font-serif text-2xl text-navy">{mod.title}</h2>
                <p className="mt-1 text-sm text-muted">
                  {formatMessage(messages.minutes, { count: mod.durationMinutes })} ·{" "}
                  {formatMessage(messages.updated, { date: formatDate(user.locale, user.market, mod.updatedAt) })}
                </p>
                <p className="mt-2 text-sm text-ink">
                  <span className="font-semibold">{messages.assignedTo}: </span>
                  {mod.markets.map((market) => marketLabel(messages, market)).join(", ")} ·{" "}
                  {mod.roles.map((role) => roleLabel(messages, role)).join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/admin/modules/${mod.id}/edit`} className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold text-royal">
                  {messages.edit}
                </Link>
                <DeleteModuleButton id={mod.id} label={messages.delete} confirm={messages.deleteConfirm} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
