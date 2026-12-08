export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="30" cy="9" r="5" className="fill-accent" />
      <path d="M6 18c6 14 12 22 17 24 4-8 9-18 20-30-10 6-15 13-19 20C20 26 14 21 6 18Z" className="fill-primary" />
      <path d="M23 42c3-7 9-17 20-30-6 9-10 18-12 26l-8 4Z" className="fill-accent" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
          WinALL <span className="text-accent">Life</span>
        </span>
        <span className={`block text-[10px] font-semibold tracking-[0.25em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          SMC LIMITED
        </span>
      </span>
    </span>
  );
}
