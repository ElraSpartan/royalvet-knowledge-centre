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
  const productClass = variant === "on-navy" ? "text-[#bd9342]" : "text-navy";
  const content = (
    <span className="inline-flex items-center gap-3">
      {/* Official wordmark from royalvet.com. Navy lettering is transparent around the edges, so it sits on white when the page behind it is navy. */}
      <Image
        src="/royal-vet-wordmark.png"
        alt="Royal Vet"
        width={960}
        height={280}
        priority
        className={
          variant === "on-navy"
            ? "h-11 w-auto rounded-md bg-white px-2 py-1"
            : "h-11 w-auto"
        }
      />
      {product ? (
        <span className={`text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${productClass}`}>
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
