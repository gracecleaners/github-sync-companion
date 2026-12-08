import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PendingNote, pageHead } from "@/components/site/blocks";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "How WinALL Life – SMC Limited handles information submitted through this website."),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Privacy Policy" intro="How we handle the information you share with us." />
      <section className="mx-auto max-w-3xl space-y-5 px-4 py-16 text-muted-foreground sm:px-6">
        <PendingNote>This is a draft summary. The company's final privacy policy will replace it before launch.</PendingNote>
        <p>When you send an inquiry, we collect the details you provide — such as your name, organization, email, phone number and message — only so we can respond to you and discuss your needs.</p>
        <p>We do not sell your information. Only the WinALL Life team can see the inquiries submitted on this website.</p>
        <p>To ask us to update or remove your details, contact us at the email addresses listed on our Contact page.</p>
      </section>
    </>
  );
}
