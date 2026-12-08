import { describe, expect, it } from "vitest";
import { buildInquiryNotification, inquiryKindLabels } from "@/lib/inquiry-notification";
import { inquirySubmissionSchema } from "@/lib/inquiries";
import { INQUIRY_NOTIFICATION_RECIPIENTS, SMTP_SENDER_EMAIL } from "@/lib/site";

const values = {
  full_name: "Test Visitor",
  organization: "Test Organisation",
  email: "visitor@example.com",
  phone: "+256 700 000 000",
  service: "Corporate Training",
  preferred_date: "2026-12-20",
  message: "Please contact me about a team workshop.",
  consent: true as const,
};

describe("Inquiry email alerts", () => {
  it("uses Oscar's Gmail as sender and alerts Winston and Patricia", () => {
    expect(SMTP_SENDER_EMAIL).toBe("okumuoscar1712@gmail.com");
    expect(INQUIRY_NOTIFICATION_RECIPIENTS).toEqual(["saveafricasongs@gmail.com", "patajulong@gmail.com"]);
  });

  it.each(["general", "consultation", "program", "event"] as const)("builds an alert for %s submissions", (kind) => {
    const alert = buildInquiryNotification({ id: "test-reference", kind, values, details: {} });
    expect(alert.subject).toBe(`New ${inquiryKindLabels[kind]} — WinALL Life website`);
    expect(alert.text).toContain("Reference: test-reference");
    expect(alert.text).toContain(values.message);
  });

  it("includes program-specific details in the alert", () => {
    const alert = buildInquiryNotification({
      id: "program-reference",
      kind: "program",
      values,
      details: { "Approximate number of participants": "25" },
    });
    expect(alert.text).toContain("Approximate number of participants: 25");
  });
});

describe("Inquiry server validation", () => {
  it("requires consent before a submission can be stored or emailed", () => {
    const result = inquirySubmissionSchema.safeParse({
      kind: "consultation",
      values: { ...values, consent: false },
      details: {},
    });
    expect(result.success).toBe(false);
  });
});
