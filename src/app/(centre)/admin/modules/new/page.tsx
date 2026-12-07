import Link from "next/link";
import { Suspense } from "react";
import { PageFallback } from "@/components/fallbacks";
import { ModuleForm } from "@/components/module-form";
import { getMessages } from "@/i18n";
import type { ModuleFormValues } from "@/lib/constants";
import { requireUser } from "@/lib/session";

export const metadata = { title: "New module" };

const blank: ModuleFormValues = {
  title: "",
  description: "",
  category: "CLINICAL",
  durationMinutes: 20,
  videoUrl: "",
  pdfUrl: "",
  isSample: true,
  markets: ["CA"],
  roles: ["VET_TECH"],
  sections: [{ heading: "", body: "" }],
};

export default function NewModulePage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <NewModuleScreen />
    </Suspense>
  );
}

async function NewModuleScreen() {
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
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/admin" className="text-sm font-semibold text-royal underline">
        {messages.adminTitle}
      </Link>
      <h1 className="mt-3 font-serif text-4xl text-navy">{messages.newModule}</h1>
      <div className="mt-6">
        <ModuleForm messages={messages} initial={blank} />
      </div>
    </div>
  );
}
