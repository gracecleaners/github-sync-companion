import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { inquirySubmissionSchema } from "@/lib/inquiries";

const FORM_ERROR = "We couldn't send your inquiry. Please try again or contact us directly.";
const RATE_LIMIT = 5;
const RATE_LIMIT_WINDOW_SECONDS = 10 * 60;

async function inquiryBucket() {
  const forwarded = getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim();
  const address = getRequestHeader("cf-connecting-ip") ?? forwarded ?? "unknown";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`winall-inquiry:${address}`));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    // Silently accept bot submissions caught by the hidden field without storing or emailing them.
    if (data.website) return { ok: true as const, id: null, notificationSent: false };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const bucket = await inquiryBucket();
    const { data: allowed, error: rateLimitError } = await supabaseAdmin.rpc("consume_inquiry_rate_limit", {
      _bucket: bucket,
      _limit: RATE_LIMIT,
      _window_seconds: RATE_LIMIT_WINDOW_SECONDS,
    });

    if (rateLimitError) {
      console.error("[Inquiry] Rate limit check failed:", rateLimitError.message);
      return { ok: false as const, error: FORM_ERROR };
    }
    if (!allowed) {
      return { ok: false as const, error: "Too many requests. Please wait 10 minutes and try again." };
    }

    const id = crypto.randomUUID();
    const { kind, values, details } = data;
    const { error } = await supabaseAdmin.from("inquiries").insert({
      id,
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

    if (error) {
      console.error("[Inquiry] Save failed:", error.message);
      return { ok: false as const, error: FORM_ERROR };
    }

    let notificationSent = false;
    try {
      const { sendInquiryNotification } = await import("@/lib/inquiry-notification.server");
      notificationSent = await sendInquiryNotification({ id, kind, values, details });
    } catch (error) {
      // The inquiry is safely stored, so an email outage must not lose the visitor's request.
      console.error("[Inquiry] Gmail alert failed:", error instanceof Error ? error.message : "Unknown error");
    }

    return { ok: true as const, id, notificationSent };
  });
