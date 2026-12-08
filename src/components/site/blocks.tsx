import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, intro, image, children }: { eyebrow: string; title: string; intro: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {image && <img src={image} alt="" className="absolute inset-0 hidden h-full w-full object-cover opacity-25 lg:block" fetchPriority="high" />}
      <div className="absolute inset-0 hidden bg-linear-to-r from-navy-deep via-primary/90 to-primary/50 lg:block" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-sm text-primary-foreground/70">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span aria-current="page" className="text-accent">{eyebrow}</span>
        </nav>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-primary-foreground/85">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {/* On small screens the photo sits below the text at full strength instead of fading behind it. */}
      {image && <img src={image} alt="" className="relative aspect-[16/9] w-full object-cover lg:hidden" fetchPriority="high" />}
    </section>
  );
}

export function SectionHeading({ title, intro, center = false }: { title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className={`gold-rule text-3xl font-extrabold sm:text-4xl ${center ? "[&::after]:mx-auto" : ""}`}>{title}</h2>
      {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function GoldButton({ to, children }: { to: "/contact" | "/services" | "/programs" | "/team" | "/insights" | "/about"; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-bold text-accent-foreground shadow-sm transition hover:brightness-105">
      {children} <ChevronRight className="h-4 w-4" />
    </Link>
  );
}

export function OutlineButton({ to, children, light = false }: { to: "/contact" | "/services" | "/programs" | "/team" | "/about" | "/speaking-events"; children: ReactNode; light?: boolean }) {
  return (
    <Link to={to} className={`inline-flex items-center rounded-md border-2 px-6 py-3 font-bold transition ${light ? "border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground/10" : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"}`}>
      {children}
    </Link>
  );
}

export function CtaBand({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <section className="bg-primary">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-primary-foreground">{title}</h2>
          <p className="mt-2 max-w-2xl text-primary-foreground/80">{text}</p>
        </div>
        <GoldButton to="/contact">{button}</GoldButton>
      </div>
    </section>
  );
}

export function PendingNote({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-accent bg-gold-soft px-4 py-3 text-sm text-accent-foreground">{children}</p>;
}

export function pageHead(title: string, description: string) {
  const full = `${title} | WinALL Life – SMC Limited`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
