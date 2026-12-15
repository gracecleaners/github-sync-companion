import winston from "@/assets/winston-mukasa.jpg";
import patricia from "@/assets/patricia-ajulong.jpg";
import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, GoldButton, OutlineButton, PageHero, SectionHeading, pageHead } from "@/components/site/blocks";
import { contacts } from "@/lib/site";

export const Route = createFileRoute("/team")({
  head: () => pageHead("Our Team", "Meet WinALL Life directors Winston Mukasa and Patricia Ajulong, bringing leadership development, human resources, organizational development and community empowerment expertise in Kampala."),
  component: Team,
});

const people = [
  {
    name: "Winston Mukasa",
    role: "Founder & Director",
    expertise: "Missionary · Leadership Coach · Speaker & Trainer · Singer-Songwriter · Community Development Practitioner",
    image: winston,
    imageAlt: "Winston Mukasa, Founder and Director of WinALL Life",
    summary: "A Ugandan missionary and Maxwell Certified Leadership Coach, Speaker and Trainer, Winston is committed to raising generational servant leaders and empowering communities.",
    details: [
      "He serves as a Local Missionary with Gospel Operation Africa (GOA), contributing to organizational operations, community development, children’s and youth empowerment, and cross-cultural missions. As Founder of WinALL Life, he sees the initiative as an expression of his calling and tentmaking ministry, bringing together leadership development, coaching, mentoring, training and strategic partnerships.",
      "Winston is also a singer and songwriter with three released albums. He uses music to inspire hope, engage diverse audiences and support initiatives that empower young people.",
    ],
    distinctionTitle: "Personal vision",
    distinction: "To live authentically, serve wholeheartedly, invest eternally, and leave a legacy.",
    mission: "Personal mission: To plant seeds of eternal value.",
    closing: "Local Assignment. Global Mandate. Eternal Impact.",
  },
  {
    name: "Patricia Ajulong",
    role: "Partner & Co-Director",
    expertise: "Human Resource Consultant · Organizational Development Practitioner · Career Development Mentor · Pastor",
    image: patricia,
    imageAlt: "Patricia Ajulong, Partner and Co-Director of WinALL Life",
    summary: "Patricia is a Human Resource Consultant specializing in employee relations, Ugandan labour legislation, career development, team building and organizational development.",
    details: [
      "As Partner and Co-Director of WinALL Life, she brings human resource expertise, people development, organizational effectiveness and faith-based leadership. Her work helps equip individuals, empower teams, develop institutional structures and build sustainable cultures rooted in integrity, excellence and service.",
      "Patricia also serves as a pastor at Christ Heart Ministries International, integrating biblical values into leadership, professional development and people management.",
    ],
    distinctionTitle: "Academic & professional qualifications",
    qualifications: [
      "Master’s Degree in Human Resource Management (in progress)",
      "Postgraduate Diploma in Human Resource Management",
      "Bachelor’s Degree in Social Work and Social Administration",
      "Certificate in Public Speaking",
    ],
    closing: "Developing People. Strengthening Organizations. Transforming Communities.",
  },
];

function Team() {
  return (
    <>
      <PageHero eyebrow="Our Team" title="Meet Our Leadership Team." intro="At WinALL Life, we believe lasting transformation begins with intentionally investing in people. Our leadership brings together expertise in leadership development, human resource management, community empowerment, organizational development and faith-driven service." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {people.map((person) => {
            const contact = contacts.find((entry) => entry.name === person.name);
            return (
              <article key={person.name} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                <img src={person.image} alt={person.imageAlt} loading="lazy" className="aspect-[3.5/4] w-full object-cover object-top" />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-extrabold sm:text-3xl">{person.name}</h2>
                  <p className="mt-1 font-bold text-accent-foreground">{person.role}</p>
                  {contact && <a href={`mailto:${contact.email}`} className="mt-2 inline-block text-sm font-semibold text-primary underline underline-offset-4">{contact.email}</a>}
                  <p className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground">{person.expertise}</p>
                  <p className="mt-5 leading-relaxed text-muted-foreground">{person.summary}</p>
                  <details className="group mt-5 border-t border-border pt-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-primary marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                      <span>Read full profile</span>
                      <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-180">⌄</span>
                    </summary>
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                      {person.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      <div className="rounded-xl bg-muted p-5">
                        <h3 className="font-bold text-foreground">{person.distinctionTitle}</h3>
                        {"qualifications" in person ? (
                          <ul className="mt-3 list-disc space-y-2 pl-5">
                            {person.qualifications.map((qualification) => <li key={qualification}>{qualification}</li>)}
                          </ul>
                        ) : <p className="mt-2">{"distinction" in person ? person.distinction : ""}</p>}
                        {"mission" in person && <p className="mt-3 font-medium text-foreground">{person.mission}</p>}
                      </div>
                      <p className="font-bold text-primary">{person.closing}</p>
                    </div>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="bg-muted py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading center title="Our Shared Commitment" intro="Together, Winston and Patricia bring complementary gifts and professional expertise in service of faith-driven transformation." />
          <ul className="mx-auto mt-8 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
            {["Raise generational servant leaders", "Develop individuals and empower teams", "Strengthen organizations and institutional capacity", "Promote healthy, values-driven workplace cultures", "Build partnerships for sustainable community transformation", "Create opportunities that empower the next generation"].map((commitment) => (
              <li key={commitment} className="rounded-lg border border-border bg-card p-4 text-sm font-medium shadow-sm">{commitment}</li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap justify-center gap-3"><GoldButton to="/contact">Work With Us</GoldButton><OutlineButton to="/contact">Contact Our Team</OutlineButton></div>
        </div>
      </section>
      <CtaBand title="Ready to take your next step?" text="Let's build people together." button="Let's Work Together" />
    </>
  );
}
