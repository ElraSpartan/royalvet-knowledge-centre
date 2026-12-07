import Link from "next/link";
import { LogoMark } from "./icons";

export function Logo({
  variant = "on-cream",
  href,
  product,
}: {
  variant?: "on-cream" | "on-navy";
  href?: string;
  product?: string;
}) {
  const word = variant === "on-navy" ? "text-cream" : "text-navy";
  const sub = variant === "on-navy" ? "text-[#f3e6c8]" : "text-[#7a5416]";
  const content = (
    <span className="inline-flex items-center gap-3">
      <LogoMark variant={variant} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.45rem] tracking-tight ${word}`}>RoyalVet</span>
        {product ? (
          <span className={`mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${sub}`}>
            {product}
          </span>
        ) : null}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="rounded-lg">
      {content}
    </Link>
  );
}
