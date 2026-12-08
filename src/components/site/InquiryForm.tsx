import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { inquirySchema, type InquiryKind } from "@/lib/inquiries";
import { submitInquiry } from "@/lib/inquiries.functions";
import { serviceOptions } from "@/lib/site";

export type ExtraField = { name: string; label: string; type?: "text" | "number" };

const inputCls = "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-hidden focus:border-accent focus:ring-2 focus:ring-ring/40";

export function InquiryForm({
  kind = "general",
  defaultService = "",
  extraFields = [],
  messageLabel = "Message / Training Need",
  submitLabel = "Send an Inquiry",
  showService = true,
  dateLabel = "Event or Preferred Date",
}: {
  kind?: InquiryKind;
  defaultService?: string;
  extraFields?: ExtraField[];
  messageLabel?: string;
  submitLabel?: string;
  showService?: boolean;
  dateLabel?: string;
}) {
  const runInquiry = useServerFn(submitInquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const str = (k: string) => String(fd.get(k) ?? "");
    const parsed = inquirySchema.safeParse({
      full_name: str("full_name"),
      organization: str("organization"),
      email: str("email"),
      phone: str("phone"),
      service: str("service"),
      preferred_date: str("preferred_date"),
      message: str("message"),
      consent: fd.get("consent") === "on",
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        errs[key] ??= issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setServerError("");
    setStatus("sending");
    const details: Record<string, string> = {};
    for (const f of extraFields) details[f.label] = str(f.name).slice(0, 300);
    try {
      const result = await runInquiry({
        data: { kind, values: parsed.data, details, website: str("website") },
      });
      if (!result.ok) throw new Error(result.error);
      setStatus("done");
      form.reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-xl border border-border bg-card p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-4 text-2xl font-bold">Thank you — your inquiry has been sent.</h3>
        <p className="mt-2 text-muted-foreground">Our team will get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-semibold text-primary underline">Send another inquiry</button>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-destructive">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8">
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="text-sm font-semibold">Full Name *<input name="full_name" className={inputCls} autoComplete="name" aria-invalid={!!errors["full_name"]} aria-describedby="full_name-err" />{err("full_name")}</label>
      <label className="text-sm font-semibold">Organization (optional)<input name="organization" className={inputCls} autoComplete="organization" /></label>
      <label className="text-sm font-semibold">Email Address *<input name="email" type="email" className={inputCls} autoComplete="email" aria-invalid={!!errors["email"]} aria-describedby="email-err" />{err("email")}</label>
      <label className="text-sm font-semibold">Phone / WhatsApp<input name="phone" type="tel" className={inputCls} autoComplete="tel" /></label>
      {showService && (
        <label className="text-sm font-semibold">Service of Interest
          <select name="service" defaultValue={defaultService} className={inputCls}>
            <option value="">Select a service</option>
            {defaultService && !serviceOptions.includes(defaultService) && <option value={defaultService}>{defaultService}</option>}
            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      )}
      <label className="text-sm font-semibold">{dateLabel} (optional)<input name="preferred_date" type="date" className={inputCls} /></label>
      {extraFields.map((f) => (
        <label key={f.name} className="text-sm font-semibold">{f.label}<input name={f.name} type={f.type ?? "text"} min={f.type === "number" ? 1 : undefined} className={inputCls} /></label>
      ))}
      <label className="text-sm font-semibold sm:col-span-2">{messageLabel} *<textarea name="message" rows={5} className={inputCls} aria-invalid={!!errors["message"]} aria-describedby="message-err" />{err("message")}</label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-primary" aria-describedby="consent-err" />
        <span>I agree that WinALL Life may use these details to respond to my inquiry, as described in the <Link to="/privacy" className="font-semibold text-primary underline">Privacy Policy</Link>. *</span>
      </label>
      <div className="sm:col-span-2">{err("consent")}</div>
      {status === "error" && <p role="alert" className="text-sm text-destructive sm:col-span-2">{serverError}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-bold text-accent-foreground transition hover:brightness-105 disabled:opacity-60">
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />} {submitLabel}
        </button>
      </div>
    </form>
  );
}
