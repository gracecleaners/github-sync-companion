import workshop from "@/assets/workshop.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { CtaBand, GoldButton, OutlineButton, PageHero, PendingNote, SectionHeading, pageHead } from "@/components/site/blocks";

export const Route = createFileRoute("/team")({
  head: () => pageHead("Our Team", "Meet Winston Mukasa and Patricia Ajulong, the directors of WinALL Life – SMC Limited, a leadership and people development company in Kampala."),
  component: Team,
});

const people = [
  { name: "Winston Mukasa", role: "Founder & Director", bio: ["Winston Muwanguzi Mukasa is a leadership developer, coach, speaker, facilitator, singer-songwriter and missionary. His work spans children and youth development, leadership training, mentoring, team-building experiences and community service.", "He has completed training and certification through the John Maxwell coaching, speaking and training community.", "His personal commitment is to live authentically, serve wholeheartedly, invest eternally and leave a legacy."] },
  { name: "Patricia Ajulong", role: "Partner & Co-Director", bio: ["Patricia Ajulong serves as Partner and Co-Director of WinALL Life. Together, the directors are building a people-centered company dedicated to growth and organizational impact."], pending: "Patricia's full professional biography will be added once approved." },
];

function Team() {
  return (
    <>
      <PageHero image={workshop.url} eyebrow="Our Team" title="People Committed to Developing People." intro="WinALL Life brings together a commitment to people development, servant leadership, creative communication and practical organizational learning." />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2">
        {people.map((p) => (
          <article key={p.name} className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
              <UserRound className="h-20 w-20" aria-hidden="true" />
              <span className="text-xs">Portrait coming soon</span>
            </div>
            <div className="p-7">
              <h2 className="text-2xl font-extrabold">{p.name}</h2>
              <p className="font-semibold text-accent-foreground">{p.role}</p>
              <div className="mt-4 space-y-3 text-muted-foreground">{p.bio.map((b) => <p key={b}>{b}</p>)}</div>
              {p.pending && <div className="mt-4"><PendingNote>{p.pending}</PendingNote></div>}
            </div>
          </article>
        ))}
      </section>
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading center title="Facilitators & Associates" intro="WinALL Life will feature additional coaches, trainers and facilitators here as partnerships are formally established." />
          <div className="mt-8 flex flex-wrap justify-center gap-3"><GoldButton to="/contact">Work With Us</GoldButton><OutlineButton to="/contact">Contact Our Team</OutlineButton></div>
        </div>
      </section>
      <CtaBand title="Ready to take your next step?" text="Let's build people together." button="Let's Work Together" />
    </>
  );
}
