"use client";

import { deleteModule } from "@/server/module-actions";

export function DeleteModuleButton({
  id,
  label,
  confirm,
}: {
  id: string;
  label: string;
  confirm: string;
}) {
  return (
    <form
      action={deleteModule}
      onSubmit={(event) => {
        if (!window.confirm(confirm)) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex min-h-10 items-center justify-center rounded-lg px-3 text-sm font-semibold text-danger hover:bg-white"
      >
        {label}
      </button>
    </form>
  );
}
