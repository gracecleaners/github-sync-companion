import retreat from "@/assets/retreat.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { Camera, Quote } from "lucide-react";
import { CtaBand, GoldButton, PageHero, SectionHeading, pageHead } from "@/components/site/blocks";

export const Route = createFileRoute("/success-stories")({
  head: () => pageHead("Success Stories & Testimonials", "Team building, servant leadership training and teacher professional development engagements delivered by WinALL Life in Uganda."),
  component: Stories,
});

const cases = [
  { org: "Christ Heart Ministries", year: "2025", type: "Team building", text: "Team-building engagement for 25 pastors and their spouses.", focus: "Strengthening relationships, communication, collaboration and shared purpose among pastoral couples." },
  { org: "Forgotten Children Worldwide", year: "2025", type: "Leadership training", text: "Servant leadership development training.", focus: "Character, service, responsibility and positive influence." },
  { org: "Treasures Christian International School", year: "2025", type: "Teacher development", text: "Servant leadership and effective teaching training for 50 teachers from two school campuses.", focus: "Teamwork, professional growth and teaching effectiveness." },
  { org: "Forgotten Children Worldwide", year: "2026", type: "Professional training", text: "Training for Kingdom professionals.", focus: "Faith, excellence, leadership and purpose in the workplace." },
];

function Stories() {
  return (
    <>
      <PageHero eyebrow="Success Stories" title="Real People. Real Connections. Lasting Impact." image={retreat.url} intro="Our experience includes opportunities to serve organizations seeking stronger relationships, purposeful leadership and practical capacity development." />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading title="Previous Engagements" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cases.map((c) => (
            <article key={c.org + c.year} className="rounded-xl border-l-4 border-accent bg-card p-7 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">{c.type}</span>
                <span className="text-sm font-bold text-muted-foreground">{c.year}</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold">{c.org}</h3>
              <p className="mt-2 text-foreground">{c.text}</p>
              <p className="mt-3 text-sm text-muted-foreground"><span className="font-bold text-primary">Focus: </span>{c.focus}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-muted py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading title="Testimonials" />
            <figure className="mt-8 rounded-xl border border-dashed border-accent bg-card p-7">
              <Quote className="h-8 w-8 text-accent" />
              <blockquote className="mt-3 text-muted-foreground">Genuine client testimonials will be shared here with the permission of the people and organizations we have served.</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-primary">Awaiting approval</figcaption>
            </figure>
          </div>
          <div>
            <SectionHeading title="Photo Gallery" />
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex aspect-square items-center justify-center rounded-lg bg-card text-muted-foreground"><Camera className="h-6 w-6" aria-hidden="true" /></div>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Photos from past engagements will be added once permission is confirmed.</p>
          </div>
        </div>
        <div className="mt-12 text-center"><GoldButton to="/contact">Plan Your Team Experience</GoldButton></div>
      </section>
      <CtaBand title="Ready to write your team's story?" text="Let's design an experience around your people and goals." button="Request a Proposal" />
    </>
  );
}
