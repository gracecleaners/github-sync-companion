import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { contacts, nav, TAGLINE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm font-semibold text-accent">{TAGLINE}</p>
          <p className="mt-3 text-sm text-primary-foreground/75">
            A Kampala-based, purpose-driven company focused on personal growth, leadership development, team
            effectiveness and organizational learning.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-primary-foreground/75">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-accent">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" /> Kampala, Uganda</li>
            {contacts.map((c) => (
              <li key={c.name} className="space-y-1">
                <span className="block font-semibold text-primary-foreground">{c.name}</span>
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="flex gap-2 hover:text-accent"><Phone className="h-4 w-4 shrink-0 text-accent" />{c.phone}</a>
                <a href={`mailto:${c.email}`} className="flex gap-2 break-all hover:text-accent"><Mail className="h-4 w-4 shrink-0 text-accent" />{c.email}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">Follow us</h2>
          <p className="mt-4 text-sm text-primary-foreground/60">Official social media links coming soon.</p>
          <div className="mt-3 flex gap-3" aria-label="Social media (links coming soon)">
            {[Facebook, Linkedin, Youtube, Instagram].map((Icon, i) => (
              <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/60">
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} WinALL Life – SMC Limited. All rights reserved.</p>
          <Link to="/privacy" className="hover:text-accent">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
