import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Check, Mic, Presentation, School, Sparkles, Tent, Users } from "lucide-react";
import speaking from "@/assets/speaking.jpg.asset.json";
import { PageHero, SectionHeading, pageHead } from "@/components/site/blocks";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/speaking-events")({
  head: () => pageHead("Speaking & Events", "Invite a speaker for keynotes, leadership seminars, staff development days, youth conferences and team retreats in Uganda and beyond."),
  component: Speaking,
});

const topics = ["Living and Leading on Purpose", "Servant Leadership and Lasting Influence", "Developing People and Building Stronger Teams", "The Power of Personal Transformation", "Communication, Character and Collaboration", "Leadership for the Next Generation"];
const formats = [
  { icon: Mic, name: "Keynote Addresses" }, { icon: Presentation, name: "Leadership Seminars" }, { icon: Users, name: "Staff Development Days" },
  { icon: Sparkles, name: "Youth Conferences" }, { icon: Tent, name: "Team Retreats" }, { icon: School, name: "Facilitated Workshops" },
];
// Only add events here once they are confirmed. The section stays hidden while this list is empty.
const upcomingEvents: { title: string; date: string; location: string }[] = [];

function Speaking() {
  return (
    <>
      <PageHero eyebrow="Speaking & Events" title="Conversations That Inspire Action." image={speaking.url} intro="WinALL Life supports gatherings where leaders, professionals, educators, young people and teams want to reflect, learn and take meaningful next steps. Our approach combines relevant storytelling, practical principles and audience engagement." />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading title="Speaking Topics" />
          <ul className="mt-8 space-y-4">
            {topics.map((t) => <li key={t} className="flex gap-3 text-lg font-semibold text-primary"><Check className="mt-1 h-5 w-5 shrink-0 text-accent" />{t}</li>)}
          </ul>
        </div>
        <img src={speaking.url} alt="Microphone in front of a conference audience" loading="lazy" className="rounded-2xl shadow-card" />
      </section>
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading center title="Engagement Formats" />
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
            {formats.map((f) => (
              <div key={f.name} className="flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center shadow-card">
                <f.icon className="h-8 w-8 text-accent" /><h3 className="font-bold">{f.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      {upcomingEvents.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHeading title="Upcoming Events" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {upcomingEvents.map((e) => <li key={e.title} className="flex gap-4 rounded-xl border border-border p-5"><CalendarDays className="h-6 w-6 text-accent" /><div><p className="font-bold">{e.title}</p><p className="text-sm text-muted-foreground">{e.date} · {e.location}</p></div></li>)}
          </ul>
        </section>
      )}
      <section id="event-inquiry" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionHeading center title="Invite a Speaker" intro="Tell us about your event and we will discuss what format best fits your goals." />
        <div className="mt-10">
          <InquiryForm
            kind="event"
            showService={false}
            dateLabel="Proposed Date"
            messageLabel="Event Purpose"
            submitLabel="Enquire About an Event"
            extraFields={[
              { name: "audience", label: "Audience" },
              { name: "location", label: "Location" },
              { name: "participants", label: "Approximate number of participants", type: "number" },
              { name: "topic", label: "Topic of interest" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
