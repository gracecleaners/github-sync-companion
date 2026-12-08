import nodemailer from "nodemailer";
import type { InquiryKind, InquiryValues } from "@/lib/inquiries";
import { buildInquiryNotification } from "@/lib/inquiry-notification";
import { INQUIRY_NOTIFICATION_RECIPIENTS, SMTP_SENDER_EMAIL } from "@/lib/site";

export async function sendInquiryNotification(input: {
  id: string;
  kind: InquiryKind;
  values: InquiryValues;
  details: Record<string, string>;
}) {
  const appPassword = process.env["GMAIL_APP_PASSWORD"];
  if (!appPassword) {
    console.warn("[Inquiry] Gmail alert skipped because GMAIL_APP_PASSWORD is not configured.");
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: SMTP_SENDER_EMAIL, pass: appPassword },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    const { subject, text } = buildInquiryNotification(input);
    await transporter.sendMail({
      from: { name: "WinALL Life Website", address: SMTP_SENDER_EMAIL },
      to: [...INQUIRY_NOTIFICATION_RECIPIENTS],
      replyTo: input.values.email,
      subject,
      text,
    });
    console.log(`[Inquiry] Gmail alert sent to ${INQUIRY_NOTIFICATION_RECIPIENTS.join(", ")}`);
    return true;
  } finally {
    transporter.close();
  }
}
