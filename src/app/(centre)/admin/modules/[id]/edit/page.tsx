import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DeleteModuleButton } from "@/components/delete-module-button";
import { PageFallback } from "@/components/fallbacks";
import { ModuleForm } from "@/components/module-form";
import { getMessages } from "@/i18n";
import { isCategory, isJobRole, isMarket, type ModuleFormValues } from "@/lib/constants";
import { getModuleById } from "@/lib/modules";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Edit module" };

export default function EditModulePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<PageFallback />}>
      <EditScreen params={params} />
    </Suspense>
  );
}

async function EditScreen({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const messages = getMessages(user.locale);
  if (!user.isAdmin) {
    return (
      <div>
        <h1 className="font-serif text-4xl text-navy">{messages.forbiddenTitle}</h1>
        <p className="mt-3 text-muted">{messages.forbiddenBody}</p>
      </div>
    );
  }
  const { id } = await params;
  const mod = await getModuleById(id);
  if (!mod) notFound();
  const initial: ModuleFormValues = {
    id: mod.id,
    title: mod.title,
    description: mod.description,
    category: isCategory(mod.category) ? mod.category : "CLINICAL",
    durationMinutes: mod.durationMinutes,
    videoUrl: mod.videoUrl ?? "",
    pdfUrl: mod.pdfUrl ?? "",
    isSample: mod.isSample,
    markets: mod.markets.filter(isMarket),
    roles: mod.roles.filter(isJobRole),
    sections: mod.sections,
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-3">
        <Link href="/admin" className="text-sm font-semibold text-royal underline">
          {messages.adminTitle}
        </Link>
        <DeleteModuleButton id={mod.id} label={messages.delete} confirm={messages.deleteConfirm} />
      </div>
      <h1 className="mt-3 font-serif text-4xl text-navy">{messages.editModule}</h1>
      <div className="mt-6">
        <ModuleForm messages={messages} initial={initial} />
      </div>
    </div>
  );
}
