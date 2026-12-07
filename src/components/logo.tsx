import Image from "next/image";
import Link from "next/link";

export function Logo({
  variant = "on-cream",
  href,
  product,
}: {
  variant?: "on-cream" | "on-navy";
  href?: string;
  product?: string;
}) {
  const onNavy = variant === "on-navy";
  const content = (
    <span className={onNavy ? "block w-full max-w-[34rem]" : "inline-flex items-center gap-3"}>
      <Image
        src={onNavy ? "/royal-vet-wordmark-gold.png" : "/royal-vet-wordmark.png"}
        alt="Royal Vet"
        width={onNavy ? 1921 : 960}
        height={onNavy ? 564 : 280}
        priority={onNavy}
        className={onNavy ? "h-auto w-full" : "h-11 w-auto"}
      />
      {product && !onNavy ? (
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-navy">
          {product}
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="rounded-lg">
      {content}
    </Link>
  );
}
