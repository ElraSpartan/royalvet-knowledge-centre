export function MapleLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M32 2.5c.4 7.2 1.2 9.6 6.4 12.2-6.6 1.2-8.2 5.4-6.2 10.2 5.6-2.2 9.2-1.2 13.2 1.6-5.4 2.4-7.2 6.2-5.2 11.2 4.2-.6 7.2.4 10.2 3.2-7.6 3.6-9.4 8-7.2 13.4-5.2-5.4-7.6-5.6-10.2-3.2.2 6.2 1.2 10.4-.2 14.4h-3.6c-1.4-4-.4-8.2-.2-14.4-2.6-2.4-5-2.2-10.2 3.2 2.2-5.4.4-9.8-7.2-13.4 3-2.8 6-3.8 10.2-3.2 2-5 0-8.8-5.2-11.2 4-2.8 7.6-3.8 13.2-1.6 2-4.8.4-9-6.2-10.2C30.8 12.1 31.6 9.7 32 2.5zM29.2 52.2h5.6L33.4 62h-2.8l-1.4-9.8z"
      />
    </svg>
  );
}

export function UsFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 44" className={className} aria-hidden="true">
      <rect width="64" height="44" rx="4" fill="#f4f1ea" />
      <g fill="#b42334">
        <rect width="64" height="3.38" />
        <rect y="6.77" width="64" height="3.38" />
        <rect y="13.54" width="64" height="3.38" />
        <rect y="20.31" width="64" height="3.38" />
        <rect y="27.08" width="64" height="3.38" />
        <rect y="33.85" width="64" height="3.38" />
        <rect y="40.62" width="64" height="3.38" />
      </g>
      <rect width="28" height="23.7" rx="2" fill="#1e3f73" />
      <g fill="#f4f1ea">
        <circle cx="4.2" cy="3.6" r="1" />
        <circle cx="9.4" cy="3.6" r="1" />
        <circle cx="14.6" cy="3.6" r="1" />
        <circle cx="19.8" cy="3.6" r="1" />
        <circle cx="25" cy="3.6" r="1" />
        <circle cx="6.8" cy="7.4" r="1" />
        <circle cx="12" cy="7.4" r="1" />
        <circle cx="17.2" cy="7.4" r="1" />
        <circle cx="22.4" cy="7.4" r="1" />
        <circle cx="4.2" cy="11.2" r="1" />
        <circle cx="9.4" cy="11.2" r="1" />
        <circle cx="14.6" cy="11.2" r="1" />
        <circle cx="19.8" cy="11.2" r="1" />
        <circle cx="25" cy="11.2" r="1" />
        <circle cx="6.8" cy="15" r="1" />
        <circle cx="12" cy="15" r="1" />
        <circle cx="17.2" cy="15" r="1" />
        <circle cx="22.4" cy="15" r="1" />
        <circle cx="4.2" cy="18.8" r="1" />
        <circle cx="9.4" cy="18.8" r="1" />
        <circle cx="14.6" cy="18.8" r="1" />
        <circle cx="19.8" cy="18.8" r="1" />
        <circle cx="25" cy="18.8" r="1" />
      </g>
    </svg>
  );
}

export function LogoMark({ variant }: { variant: "on-cream" | "on-navy" }) {
  const background = variant === "on-cream" ? "#0c2340" : "#f3e6c8";
  const foreground = variant === "on-cream" ? "#f3e6c8" : "#0c2340";
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={background} />
      <path
        fill={foreground}
        d="M8 22.2 11.4 15.2l4.2 5.4L20 11.2l4.4 9.4 4.2-5.4L32 22.2v2.4H8V22.2z"
      />
      <rect x="11" y="26.4" width="18" height="2.4" rx="1.1" fill={foreground} />
    </svg>
  );
}
