import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Building, Mic, Sprout, Target, Users, UsersRound, GraduationCap } from "lucide-react";
import coaching from "@/assets/coaching.jpg.asset.json";
import leadership from "@/assets/leadership.jpg.asset.json";
import team from "@/assets/team.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import speaking from "@/assets/speaking.jpg.asset.json";
import growth from "@/assets/growth.jpg.asset.json";
import { CtaBand, PageHero, pageHead } from "@/components/site/blocks";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Our Services", "Personal development coaching, leadership development, team building in Kampala, corporate training and organizational development across Uganda."),
  component: Services,
});

const services = [
  { icon: Sprout, img: coaching.url, alt: "One-to-one coaching session", title: "Personal Growth & Coaching", text: "One-to-one and group conversations focused on self-awareness, purpose, goal setting, growth habits, personal effectiveness and navigating transitions." },
  { icon: UsersRound, img: leadership.url, alt: "Chess king symbolising leadership", title: "Leadership Development", text: "Training and coaching for emerging leaders, managers and teams in servant leadership, character, influence, communication, responsibility and leading others well." },
  { icon: Users, img: team.url, alt: "Team joining hands", title: "Team Building & Culture", text: "Interactive team experiences and facilitated retreats that develop trust, collaboration, communication, shared understanding and alignment around goals." },
  { icon: Briefcase, title: "HR & People Development", text: "Capacity-building conversations for organizations on staff development, engagement, performance conversations and people-centered workplace practices. Scope is tailored to each engagement." },
  { icon: Target, img: hero.url, alt: "Corporate training workshop", title: "Corporate Training", text: "Practical workshops in communication, emotional intelligence, collaboration, workplace effectiveness and related skills." },
  { icon: Building, title: "Organizational Development", text: "Facilitated conversations on culture, change, alignment, team effectiveness and strategic priorities." },
  { icon: Mic, img: speaking.url, alt: "Microphone in front of an audience", title: "Speaking & Facilitation", text: "Keynotes, motivational talks, panel or group facilitation and workshops designed to spark reflection and meaningful action." },
  { icon: GraduationCap, img: growth.url, alt: "Young seedling growing", title: "Youth & Next-Generation Leadership", text: "Mentoring and developmental experiences that help young people identify potential, build character and practice leadership." },
];

function Services() {
  return (
    <>
      <PageHero eyebrow="Our Services" title="Solutions That Move People Forward." image={team.url} intro="We design engaging coaching, training and facilitated experiences around the needs of individuals, teams and organizations. Our services focus on practical growth that can be applied beyond the training room." />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2">
        {services.map((s) => (
          <article key={s.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
            {s.img ? <img src={s.img} alt={s.alt} loading="lazy" className="aspect-[16/7] w-full object-cover" /> : <div className="flex aspect-[16/7] items-center justify-center bg-muted"><s.icon className="h-16 w-16 text-accent" /></div>}
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center gap-3"><s.icon className="h-6 w-6 shrink-0 text-accent" /><h2 className="text-xl font-extrabold">{s.title}</h2></div>
              <p className="mt-3 flex-1 text-muted-foreground">{s.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact" search={{ service: s.title }} className="rounded-md bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground">Request a Proposal</Link>
                <Link to="/contact" search={{ service: s.title }} className="rounded-md border-2 border-primary px-5 py-2 text-sm font-bold text-primary">Discuss Your Needs</Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <CtaBand title="Not sure which service fits?" text="Tell us about your people and your goals, and we'll recommend a fitting approach." button="Request a Proposal" />
    </>
  );
}
