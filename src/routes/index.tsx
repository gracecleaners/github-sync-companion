import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Building2, Church, GraduationCap, HeartHandshake, Quote, Sprout, User, Users, UsersRound, Presentation, Compass, Rocket, Repeat } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import approach from "@/assets/approach.jpg.asset.json";
import growth from "@/assets/growth.jpg.asset.json";
import leadership from "@/assets/leadership.jpg.asset.json";
import team from "@/assets/team.jpg.asset.json";
import { CtaBand, GoldButton, OutlineButton, SectionHeading, pageHead } from "@/components/site/blocks";
import { TAGLINE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Leadership Training & Team Building in Kampala, Uganda", "WinALL Life helps individuals, leaders, teams and organizations in Uganda discover their potential through coaching, leadership development, team building and corporate training."),
  component: Index,
});

const solutions = [
  { icon: Sprout, title: "Personal Growth & Transformation", text: "Purpose, mindset, goal-setting and personal effectiveness." },
  { icon: UsersRound, title: "Coaching & Leadership Development", text: "Equipping leaders to grow in character, confidence, responsibility and influence." },
  { icon: Users, title: "Team Building & Culture", text: "Building trust, communication, collaboration and shared purpose." },
  { icon: Presentation, title: "Training & Organizational Development", text: "Practical learning and facilitated conversations that improve people and team effectiveness." },
];
const audiences = [
  { icon: User, label: "Individuals & Professionals" },
  { icon: Building2, label: "Businesses & Organizations" },
  { icon: HeartHandshake, label: "NGOs & Nonprofits" },
  { icon: GraduationCap, label: "Schools & Institutions" },
  { icon: Church, label: "Churches & Faith-Based Organizations" },
  { icon: Briefcase, label: "Youth & Community Groups" },
];
export const stages = [
  { icon: Compass, name: "Discover", text: "Discover strengths and purpose." },
  { icon: Sprout, name: "Develop", text: "Develop character and capacity." },
  { icon: Rocket, name: "Deploy", text: "Deploy learning in everyday life and work." },
  { icon: Repeat, name: "Multiply", text: "Multiply impact by helping others grow." },
];
const featured = [
  { img: growth.url, alt: "Young seedling growing in soil", title: "Personal Growth Workshops", text: "Self-awareness, strengths, vision, goals and practical next steps." },
  { img: leadership.url, alt: "Gold chess king standing on a board", title: "Leadership Development Programs", text: "Values, responsibility, communication, service and influence for emerging leaders." },
  { img: team.url, alt: "Team members joining hands in a circle", title: "Team-Building Experiences", text: "Interactive activities and guided reflection that build trust and shared purpose." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary">
        <div className="mx-auto grid max-w-7xl items-center lg:grid-cols-2">
          <div className="relative z-10 px-4 py-16 sm:px-6 lg:py-24">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">{TAGLINE}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] text-primary-foreground sm:text-6xl">Live with Purpose. Lead with Impact.</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
              WinALL Life helps individuals, leaders, teams and organizations discover their potential, develop their capacity and put growth into action. Through coaching, leadership development, team building and practical training, we equip people to lead with character, strengthen relationships and create lasting impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GoldButton to="/services">Explore Our Services</GoldButton>
              <OutlineButton to="/contact" light>Request a Consultation</OutlineButton>
            </div>
          </div>
          <div className="relative h-72 lg:h-full lg:min-h-[600px]">
            <img src={hero.url} alt="Facilitator leading an engaged leadership workshop" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-primary to-transparent lg:block lg:w-1/3" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <SectionHeading center title="Welcome to WinALL Life" intro="We believe there is potential within every person that can remain undiscovered, undeveloped or unused. Our work is about unlocking that potential—and helping people translate learning into purposeful action." />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <SectionHeading center title="Our Core Solutions" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s) => (
            <Link key={s.title} to="/services" className="group rounded-xl border border-border bg-card p-7 text-center shadow-card transition hover:-translate-y-1">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-soft"><s.icon className="h-8 w-8 text-accent" /></span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading center title="Who We Serve" />
          <ul className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {audiences.map((a) => (
              <li key={a.label} className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-card shadow-card"><a.icon className="h-7 w-7 text-accent" /></span>
                <span className="text-sm font-semibold text-primary">{a.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary">
        <img src={approach.url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/40 to-navy-deep" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="gold-rule text-3xl font-extrabold text-primary-foreground sm:text-4xl">Our Approach</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((s, i) => (
              <li key={s.name} className="relative rounded-xl border border-primary-foreground/15 bg-primary-foreground/10 p-6 backdrop-blur">
                <span className="text-sm font-bold text-accent">0{i + 1}</span>
                <s.icon className="mt-3 h-8 w-8 text-accent" />
                <h3 className="mt-3 text-2xl font-extrabold text-primary-foreground">{s.name}</h3>
                <p className="mt-2 text-primary-foreground/80">{s.text}</p>
                {i < 3 && <ArrowRight className="absolute -right-5 top-1/2 hidden h-6 w-6 text-accent lg:block" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <SectionHeading title="Featured Programs" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {featured.map((f) => (
              <Link key={f.title} to="/programs" className="group overflow-hidden rounded-xl border border-border bg-card shadow-card">
                <img src={f.img} alt={f.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-5">
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">Learn more <ArrowRight className="h-4 w-4 text-accent" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading title="What Clients Say" />
          <figure className="mt-10 rounded-xl border border-dashed border-accent bg-gold-soft p-7">
            <Quote className="h-8 w-8 text-accent" />
            <blockquote className="mt-3 text-muted-foreground">Client testimonials will appear here once approved by the organizations we have served.</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-primary">Testimonials coming soon</figcaption>
          </figure>
        </div>
      </section>

      <CtaBand title="Ready to take your next step?" text="Let's build people together. Whether you are investing in yourself or developing a team, we would love to understand your goals and explore a fitting learning experience." button="Let's Work Together" />
    </>
  );
}
