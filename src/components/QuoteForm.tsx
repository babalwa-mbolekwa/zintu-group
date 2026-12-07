"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import clsx from "clsx";
import { submitQuote, type QuoteState } from "@/actions/quote";

type Props = {
  division: "events" | "construction" | "tech" | "funding" | "general";
  /** Items picked from the Events catalogue */
  items?: { name: string; qty: number }[];
  showDivisionPicker?: boolean;
  dateLabel?: string;
};

const initial: QuoteState = { status: "idle" };

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export function QuoteForm({ division, items = [], showDivisionPicker = false, dateLabel = "Date needed" }: Props) {
  const [state, action, pending] = useActionState(submitQuote, initial);
  const err = (f: string) => state.fieldErrors?.[f]?.[0];

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-white p-10 text-center">
        <CheckCircle2 className="size-12 text-brand" aria-hidden />
        <p className="text-lg font-semibold">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-line bg-white p-6 sm:p-8" noValidate>
      {showDivisionPicker ? (
        <label className="block">
          <span className="text-sm font-semibold">How can we help?</span>
          <select name="division" defaultValue={division} className={inputClass}>
            <option value="general">General enquiry</option>
            <option value="events">Events & hire (tents, chairs, toilets…)</option>
            <option value="construction">Construction</option>
            <option value="tech">Website, app or SEO</option>
            <option value="funding">Funding, sponsorship or investment</option>
          </select>
        </label>
      ) : (
        <input type="hidden" name="division" value={division} />
      )}

      <input type="hidden" name="items" value={JSON.stringify(items)} />
      {/* Honeypot field, hidden from people */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {items.length > 0 && (
        <div className="rounded-xl bg-paper p-4">
          <p className="text-sm font-semibold">Your selection</p>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {items.map((i) => (
              <li key={i.name}>
                {i.qty} × {i.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={err("name")}>
          <input name="name" required autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Phone / WhatsApp" error={err("phone")}>
          <input name="phone" type="tel" required autoComplete="tel" className={inputClass} />
        </Field>
        <Field label="Email (optional)" error={err("email")}>
          <input name="email" type="email" autoComplete="email" className={inputClass} />
        </Field>
        <Field label={`${dateLabel} (optional)`}>
          <input name="eventDate" type="date" className={inputClass} />
        </Field>
      </div>
      <Field label="Location (town / village)">
        <input name="location" className={inputClass} placeholder="e.g. Sterkspruit" />
      </Field>
      <Field label="Anything else we should know?">
        <textarea name="message" rows={4} className={inputClass} />
      </Field>

      {state.status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {pending ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      {children}
      {error && <span className={clsx("mt-1 block text-sm text-red-600")}>{error}</span>}
    </label>
  );
}
