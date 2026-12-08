import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import growth from "@/assets/growth.jpg.asset.json";
import leadership from "@/assets/leadership.jpg.asset.json";
import team from "@/assets/team.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import coaching from "@/assets/coaching.jpg.asset.json";
import approach from "@/assets/approach.jpg.asset.json";
import speaking from "@/assets/speaking.jpg.asset.json";
import { PageHero, SectionHeading, pageHead } from "@/components/site/blocks";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/programs")({
  head: () => pageHead("Programs & Workshops", "Leadership development programs, team-building experiences, professional development workshops and youth leadership programs, tailored for organizations in Uganda."),
  component: Programs,
});

const TBC = "Agreed with each client";
const programs = [
  { img: leadership.url, title: "Leadership Essentials", text: "Facilitated learning for emerging leaders and teams, covering values, responsibility, communication, service and influence.", audience: "Emerging leaders, managers and teams", outcomes: "Stronger values-based leadership, responsibility and influence", format: "Facilitated workshop or training series" },
  { img: team.url, title: "Transformational Team Building", text: "Interactive activities and guided reflection to strengthen relationships, trust, teamwork and shared purpose.", audience: "Staff teams, leadership teams and ministry teams", outcomes: "Greater trust, teamwork and shared purpose", format: "Interactive team experience or retreat" },
  { img: growth.url, title: "Personal Purpose & Growth", text: "Coaching or workshops on self-awareness, strengths, vision, goals, personal discipline and practical next steps.", audience: "Individuals and professionals", outcomes: "Clear vision, goals and practical next steps", format: "One-to-one coaching or group workshop" },
  { img: hero.url, title: "Workplace Communication & Collaboration", text: "Training to strengthen communication, interpersonal effectiveness and cooperation across teams.", audience: "Organizations and departments", outcomes: "Better communication and cooperation across teams", format: "Corporate training workshop" },
  { img: coaching.url, title: "Educators & School Leadership", text: "Development sessions for teachers and school leadership teams exploring servant leadership, effective teaching, teamwork and personal excellence.", audience: "Teachers and school leadership teams", outcomes: "Servant leadership, teaching effectiveness and teamwork", format: "Staff development sessions" },
  { img: approach.url, title: "Youth Leadership & Mentorship", text: "Purpose, identity, choices, responsibility, teamwork and service for young people and emerging change-makers.", audience: "Young people and emerging change-makers", outcomes: "Purpose, character and practical leadership", format: "Mentorship sessions, camps or workshops" },
  { img: speaking.url, title: "Custom Retreats & Training", text: "We can tailor an engagement to a team's objectives, participants, setting and available time.", audience: "Any team or organization", outcomes: "Designed around your objectives", format: "Tailored retreat or training" },
];

function Programs() {
  const [selected, setSelected] = useState<string | null>(null);
  function choose(title: string) {
    setSelected(title);
    requestAnimationFrame(() => document.getElementById("program-inquiry")?.scrollIntoView({ behavior: "smooth" }));
  }
  return (
    <>
      <PageHero eyebrow="Programs & Workshops" title="Experiences Designed for Growth." image={hero.url} intro="Our workshops and programs translate meaningful ideas into practical action. We work with clients to clarify their audience, goals and desired outcomes before designing an appropriate experience." />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="mb-10 text-center text-sm text-muted-foreground">These are offerings we design and customize with you — dates and pricing are agreed for each engagement.</p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <article key={p.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
              <img src={p.img} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-extrabold">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
                <dl className="mt-4 flex-1 space-y-2 text-sm">
                  {[["Audience", p.audience], ["Expected outcomes", p.outcomes], ["Format", p.format], ["Duration", TBC]].map(([k, v]) => (
                    <div key={k}><dt className="inline font-bold text-primary">{k}: </dt><dd className="inline text-muted-foreground">{v}</dd></div>
                  ))}
                </dl>
                <button type="button" onClick={() => choose(p.title)} className="mt-6 rounded-md bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground">Request Program Details</button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="program-inquiry" className="scroll-mt-24 bg-muted py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading center title={selected ? `Plan: ${selected}` : "Plan a Workshop"} intro="Tell us about your group and goals, and we'll come back with program details." />
          <div className="mt-10">
            <InquiryForm key={selected ?? "none"} kind="program" defaultService={selected ?? ""} submitLabel="Request Program Details" extraFields={[{ name: "participants", label: "Approximate number of participants", type: "number" }]} />
          </div>
        </div>
      </section>
    </>
  );
}
