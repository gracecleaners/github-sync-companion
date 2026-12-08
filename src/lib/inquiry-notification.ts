import type { InquiryKind, InquiryValues } from "@/lib/inquiries";

export const inquiryKindLabels: Record<InquiryKind, string> = {
  general: "general inquiry",
  consultation: "consultation request",
  program: "program request",
  event: "event request",
};

export function buildInquiryNotification({
  id,
  kind,
  values,
  details,
}: {
  id: string;
  kind: InquiryKind;
  values: InquiryValues;
  details: Record<string, string>;
}) {
  const lines = [
    `A new ${inquiryKindLabels[kind]} was submitted on the WinALL Life website.`,
    "",
    `Reference: ${id}`,
    `Name: ${values.full_name}`,
    `Email: ${values.email}`,
    `Organization: ${values.organization || "Not provided"}`,
    `Phone / WhatsApp: ${values.phone || "Not provided"}`,
    `Service: ${values.service || "Not provided"}`,
    `Preferred date: ${values.preferred_date || "Not provided"}`,
  ];

  for (const [label, value] of Object.entries(details)) {
    if (value) lines.push(`${label}: ${value}`);
  }

  lines.push("", "Message:", values.message);

  return {
    subject: `New ${inquiryKindLabels[kind]} — WinALL Life website`,
    text: lines.join("\n"),
  };
}
