"use server";

import { z } from "zod";
import { Resend } from "resend";

export type QuoteState = { status: "idle" | "success" | "error"; message?: string; fieldErrors?: Record<string, string[]> };

const QuoteSchema = z.object({
  division: z.enum(["events", "construction", "tech", "general", "funding"]),
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().min(9, "Please enter a phone number we can call or WhatsApp"),
  email: z.union([z.literal(""), z.email("Please enter a valid email")]),
  eventDate: z.string().optional(),
  location: z.string().trim().optional(),
  message: z.string().trim().max(3000).optional(),
  items: z.string().optional(), // JSON list of { name, qty } from the Events catalogue
  // Honeypot: real people never see or fill this field
  website: z.string().max(0).optional(),
});

const DIVISION_LABEL = {
  events: "Zintu Events",
  construction: "Zintu Construction",
  tech: "Zintu Tech",
  general: "Zintu Group",
  funding: "Funding / sponsorship / investment",
} as const;

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const parsed = QuoteSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      return { status: "success", message: "Thank you!" }; // quietly ignore bots
    }
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const q = parsed.data;
  let items: { name: string; qty: number }[] = [];
  try {
    items = q.items ? JSON.parse(q.items) : [];
  } catch {
    items = [];
  }

  const lines = [
    `New enquiry — ${DIVISION_LABEL[q.division]}`,
    "",
    `Name: ${q.name}`,
    `Phone: ${q.phone}`,
    q.email && `Email: ${q.email}`,
    q.eventDate && `Date needed: ${q.eventDate}`,
    q.location && `Location: ${q.location}`,
    items.length > 0 && `\nItems requested:\n${items.map((i) => `  • ${i.qty} × ${i.name}`).join("\n")}`,
    q.message && `\nMessage:\n${q.message}`,
  ].filter(Boolean);
  const text = lines.join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL || "Zintu Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    // Email not set up yet (local development) — log instead so nothing is lost while testing.
    console.log("[new enquiry — email not configured]\n" + text);
    return { status: "success", message: "Thank you! We've received your enquiry and will be in touch shortly." };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      replyTo: q.email || undefined,
      subject: `Website enquiry: ${DIVISION_LABEL[q.division]} — ${q.name}`,
      text,
    });
    if (error) throw new Error(error.message);
    return { status: "success", message: "Thank you! We've received your enquiry and will be in touch shortly." };
  } catch (error) {
    console.error("Failed to send enquiry email", error);
    return {
      status: "error",
      message: "Sorry, something went wrong sending your enquiry. Please call or WhatsApp us instead.",
    };
  }
}
