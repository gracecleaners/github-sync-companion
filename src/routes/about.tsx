import youth from "@/assets/youth.jpg.asset.json";
import church from "@/assets/church.jpg.asset.json";
import school from "@/assets/school.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { Award, Eye, Gem, HandHeart, Shield, Target, TrendingUp, Users2 } from "lucide-react";
import approach from "@/assets/approach.jpg.asset.json";
import coaching from "@/assets/coaching.jpg.asset.json";
import { CtaBand, GoldButton, OutlineButton, PageHero, SectionHeading, pageHead } from "@/components/site/blocks";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "WinALL Life – SMC Limited is a Kampala-based, purpose-driven company focused on personal growth, servant leadership training, team effectiveness and organizational learning."),
  component: About,
});

const values = [
  { icon: Target, name: "Purpose", text: "Encouraging intentional, meaningful living and leadership." },
  { icon: HandHeart, name: "Service", text: "Leadership expressed by adding value to others." },
  { icon: Shield, name: "Integrity", text: "Character and trust matter as much as results." },
  { icon: TrendingUp, name: "Growth", text: "Personal and organizational development is a continual journey." },
  { icon: Award, name: "Excellence", text: "Seeking quality, relevance and practical outcomes." },
  { icon: Users2, name: "Generational Impact", text: "Developing leaders who develop other leaders." },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Developing People. Multiplying Impact." image={approach.url} intro="WinALL Life – SMC Limited is a Kampala-based, purpose-driven company focused on personal growth, leadership development, team effectiveness and organizational learning. We believe meaningful transformation starts with people and expands through the influence they have on others." />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <img src={coaching.url} alt="A coaching conversation between two professionals" loading="lazy" className="rounded-2xl shadow-card" />
        <div>
          <SectionHeading title="Our Story" />
          <p className="mt-6 text-lg text-muted-foreground">WinALL Life grew from a conviction that people should not merely recognize their gifts but develop them and use them in ways that serve others. This belief brings together coaching, servant leadership, practical training, teamwork, creativity and investment in the next generation.</p>
        </div>
      </section>
      <section className="bg-muted py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl bg-card p-8 shadow-card"><Eye className="h-9 w-9 text-accent" /><h2 className="mt-4 text-2xl font-extrabold">Our Vision</h2><p className="mt-3 text-muted-foreground">A growing movement of generational servant leaders: people of character, competence and purpose who serve others and intentionally develop the next generation.</p></div>
          <div className="rounded-xl bg-card p-8 shadow-card"><Gem className="h-9 w-9 text-accent" /><h2 className="mt-4 text-2xl font-extrabold">Our Mission</h2><p className="mt-3 text-muted-foreground">To equip individuals, leaders and organizations through coaching, practical training and transformational experiences that help people discover strengths, develop capacity, lead effectively and multiply positive impact.</p></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading center title="Our Core Values" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.name} className="flex gap-4 rounded-xl border border-border p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-soft"><v.icon className="h-6 w-6 text-accent" /></span>
              <div><h3 className="text-lg font-bold">{v.name}</h3><p className="mt-1 text-sm text-muted-foreground">{v.text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold text-primary-foreground">Our Approach</h2>
          <p className="mt-4 text-2xl font-bold text-accent">Discover → Develop → Deploy → Multiply</p>
          <p className="mt-5 text-lg text-primary-foreground/80">Our facilitation approach is to listen, equip, activate and grow—combining reflection, conversation, practical tools and application.</p>
        </div>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-3">
        {[{ src: youth.url, label: "Youth & communities" }, { src: school.url, label: "Schools & institutions" }, { src: church.url, label: "Faith-based organizations" }].map((p) => (
          <figure key={p.label} className="relative">
            <img src={p.src} alt={p.label} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="absolute bottom-0 left-0 bg-navy-deep/85 px-4 py-2 text-sm font-bold text-accent">{p.label}</figcaption>
          </figure>
        ))}
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading title="Business With Mission" />
          <p className="mt-6 text-lg text-muted-foreground">We aim to build sustainable services that also strengthen our ability to serve people, develop emerging leaders and, where possible, invest in mentorship and educational opportunities for young people in Uganda.</p>
          <p className="mt-3 text-sm text-muted-foreground">This is a direction and aspiration, not an established charitable funding program.</p>
          <div className="mt-8 flex flex-wrap gap-3"><GoldButton to="/team">Meet Our Team</GoldButton><OutlineButton to="/services">Explore Our Services</OutlineButton></div>
        </div>
        <div className="flex flex-col justify-center rounded-2xl bg-gold-soft p-10 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Our long-term aspiration</p>
          <p className="mt-3 text-6xl font-extrabold text-primary">500</p>
          <p className="text-2xl font-bold text-primary">Servant Leaders Annually</p>
          <p className="mt-4 text-sm text-muted-foreground">A future goal we are working toward — not an achieved figure.</p>
        </div>
      </section>
      <CtaBand title="Let's build people together." text="Tell us about your goals and the people you want to develop." button="Request a Consultation" />
    </>
  );
}
