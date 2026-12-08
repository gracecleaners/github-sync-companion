import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import growth from "@/assets/growth.jpg.asset.json";
import { CtaBand, PageHero, SectionHeading, pageHead } from "@/components/site/blocks";

export const Route = createFileRoute("/insights")({
  head: () => pageHead("Insights & Resources", "Practical reflections and learning tools on personal growth, servant leadership, teamwork, coaching and organizational culture."),
  component: Insights,
});

const categories = ["Personal Growth & Purpose", "Leadership & Servant Leadership", "Communication & Teamwork", "Coaching & Mentorship", "Organizational Culture", "Youth & Next-Generation Development"];
const upcoming = [
  { title: "Leadership Begins with Personal Responsibility", cat: "Leadership & Servant Leadership" },
  { title: "Discover. Develop. Deploy: Turning Potential into Impact", cat: "Personal Growth & Purpose" },
  { title: "Why Trust Matters in Team Building", cat: "Communication & Teamwork" },
  { title: "The Power of Your Story in Personal Growth", cat: "Personal Growth & Purpose" },
  { title: "Developing Leaders Who Develop Others", cat: "Coaching & Mentorship" },
];

function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights & Resources" title="Ideas for Growth. Tools for Impact." image={growth.url} intro="Growth continues beyond a coaching conversation or workshop. Our Insights & Resources page will share practical reflections and learning tools to support personal development, leadership and stronger teams." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="sr-only">Categories</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {categories.map((c) => <li key={c} className="rounded-full border border-border bg-muted px-4 py-2 text-sm font-semibold text-primary">{c}</li>)}
        </ul>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <SectionHeading center title="Coming Soon" intro="Our first articles are being written. Here are the topics we'll be sharing." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((a) => (
            <article key={a.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <BookOpen className="h-7 w-7 text-accent" />
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{a.cat}</p>
              <h3 className="mt-2 text-lg font-bold">{a.title}</h3>
              <span className="mt-4 inline-block rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-accent-foreground">In preparation</span>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Want growth beyond reading?" text="Talk to us about coaching or a workshop for your team." button="Request a Consultation" />
    </>
  );
}
