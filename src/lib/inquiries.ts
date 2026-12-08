import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const inquirySchema = z.object({
  full_name: z.string().trim().min(1, "Please enter your full name").max(120),
  organization: z.string().trim().max(160).optional(),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(40).optional(),
  service: z.string().trim().max(160).optional(),
  preferred_date: z.string().trim().max(60).optional(),
  message: z.string().trim().min(1, "Please tell us a little about your need").max(4000),
  consent: z.literal(true, { message: "Please agree so we can respond to you" }),
});

export type InquiryKind = "general" | "program" | "event" | "consultation";

export async function submitInquiry(
  kind: InquiryKind,
  values: z.infer<typeof inquirySchema>,
  details: Record<string, string> = {},
) {
  const { error } = await supabase.from("inquiries").insert({
    kind,
    full_name: values.full_name,
    organization: values.organization || null,
    email: values.email,
    phone: values.phone || null,
    service: values.service || null,
    preferred_date: values.preferred_date || null,
    message: values.message,
    consent: values.consent,
    details,
  });
  if (error) throw new Error("We couldn't send your inquiry. Please try again or contact us directly.");
}
