import { cx } from "@/lib/cx";

export const fieldClass =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-base text-ink shadow-sm";
export const labelClass = "block text-sm font-semibold text-ink";
export const primaryButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy disabled:cursor-not-allowed disabled:opacity-60";
export const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-gold hover:text-navy disabled:cursor-not-allowed disabled:opacity-60";
export const quietButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-white";

export function SampleBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-gold px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy">
      {label}
    </span>
  );
}

export function categoryTone(category: string) {
  switch (category) {
    case "CLINICAL":
      return "bg-[#e5f3f0] text-[#0c4f45]";
    case "COMMUNICATION":
      return "bg-[#e7eef8] text-[#163e73]";
    case "SAFETY":
      return "bg-[#f8efe0] text-[#6d4a12]";
    default:
      return "bg-[#eceaf1] text-[#3d3654]";
  }
}

export function CategoryPill({ category, label }: { category: string; label: string }) {
  return (
    <span className={cx("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", categoryTone(category))}>
      {label}
    </span>
  );
}

export function filterPillClass(active: boolean) {
  return cx(
    "inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-semibold",
    active ? "bg-navy text-cream" : "bg-white text-navy ring-1 ring-line hover:ring-royal",
  );
}
