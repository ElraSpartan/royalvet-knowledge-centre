"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function MobileMenu({ label, children }: { label: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [pathname]);

  return (
    <details ref={detailsRef} className="relative md:hidden">
      <summary className="menu-summary cursor-pointer rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-navy">
        {label}
      </summary>
      <div
        className="absolute right-0 z-40 mt-2 w-72 rounded-2xl border border-line bg-paper p-3 shadow-lg"
        onClick={() => {
          if (detailsRef.current) detailsRef.current.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}
