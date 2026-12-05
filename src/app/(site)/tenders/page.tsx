import type { Metadata } from "next";
import { FileDown, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tenders & Compliance",
  description:
    "Zintu Group company registration, CSD supplier number, B-BBEE level, CIDB grading and company profile for procurement and tender evaluation.",
  alternates: { canonical: "/tenders" },
};

export default async function TendersPage() {
  const s = await getSettings();

  const rows = [
    { label: "Registered name", value: s.companyName },
    { label: "CIPC registration number", value: s.cipcNumber },
    { label: "CSD supplier number", value: s.csdNumber },
    { label: "B-BBEE level", value: s.bbbeeLevel },
    { label: "CIDB grading (Construction)", value: s.cidbGrading },
    { label: "Tax compliance status", value: s.taxCompliant ? "Valid" : "Available on request" },
    { label: "Head office", value: s.address },
  ];

  return (
    <Section>
      <SectionHeading
        eyebrow="For procurement officers"
        title="Tenders & compliance"
        intro="Everything you need to evaluate Zintu Group as a supplier. Certified copies of any document are available on request."
      />

      <dl className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[18rem_1fr]">
            <dt className="font-semibold">{r.label}</dt>
            <dd className="whitespace-pre-line text-muted">{r.value || "Available on request"}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {s.companyProfileUrl ? (
          <a
            href={`${s.companyProfileUrl}?dl=Zintu-Group-Company-Profile.pdf`}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            <FileDown className="size-5" aria-hidden /> Download company profile (PDF)
          </a>
        ) : (
          <p className="text-sm text-muted">Company profile PDF coming soon — request a copy via the contact page.</p>
        )}
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-bold">Sectors we supply</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "Event logistics for municipalities and departments (tents, seating, sanitation, sound)",
            "Construction, renovations and maintenance of public facilities",
            "Websites, systems and digital services for public entities",
            "Community and youth programmes",
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden /> {t}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
