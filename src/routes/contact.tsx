import mentoring from "@/assets/mentoring.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero, SectionHeading, pageHead } from "@/components/site/blocks";
import { InquiryForm } from "@/components/site/InquiryForm";
import { contacts, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const s = search["service"];
    return typeof s === "string" && s.length < 160 ? { service: s } : {};
  },
  head: () => pageHead("Contact & Bookings", "Book a consultation with WinALL Life in Kampala, Uganda for coaching, leadership training, team building or a customized development experience."),
  component: Contact,
});

function Contact() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageHero image={mentoring.url} eyebrow="Contact & Bookings" title="Let's Build What's Next." intro="Looking for coaching, leadership training, team building or a customized development experience? Tell us about your goals and the people you want to develop. We would love to explore how WinALL Life can serve you." />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-8">
          <SectionHeading title="Get in Touch" />
          <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-accent" /><span><strong className="text-primary">Kampala, Uganda</strong><br /><span className="text-muted-foreground">Engagements in Uganda and beyond, subject to arrangement.</span></span></p>
          {contacts.map((c) => (
            <div key={c.name} className="rounded-xl border border-border p-5">
              <p className="text-lg font-bold text-primary">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.role}</p>
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="mt-3 flex gap-2 hover:text-primary"><Phone className="h-4 w-4 text-accent" />{c.phone}</a>
              <a href={`mailto:${c.email}`} className="mt-1 flex gap-2 break-all hover:text-primary"><Mail className="h-4 w-4 shrink-0 text-accent" />{c.email}</a>
            </div>
          ))}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-bold text-primary-foreground">
            <MessageCircle className="h-5 w-5 text-accent" /> Chat on WhatsApp
          </a>
        </div>
        <div>
          <h2 className="mb-6 text-2xl font-extrabold">Book a Consultation</h2>
          <InquiryForm key={service ?? ""} kind="consultation" defaultService={service ?? ""} />
        </div>
      </section>
    </>
  );
}
