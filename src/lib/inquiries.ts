import { z } from "zod";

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

export const inquiryKindSchema = z.enum(["general", "program", "event", "consultation"]);
export type InquiryKind = z.infer<typeof inquiryKindSchema>;
export type InquiryValues = z.infer<typeof inquirySchema>;

export const inquiryDetailsSchema = z.record(z.string().max(100), z.string().max(300)).refine(
  (details) => Object.keys(details).length <= 12,
  "Too many additional fields",
);

export const inquirySubmissionSchema = z.object({
  kind: inquiryKindSchema,
  values: inquirySchema,
  details: inquiryDetailsSchema,
  website: z.string().max(200).optional(),
});

export type InquirySubmission = z.infer<typeof inquirySubmissionSchema>;
