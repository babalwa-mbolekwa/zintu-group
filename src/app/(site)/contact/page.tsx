import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { QuoteForm } from "@/components/QuoteForm";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Zintu Group in Sterkspruit for event hire, construction and tech quotes.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSettings();
  const wa = whatsappLink(s.whatsappNumber, "Hi Zintu Group, I’d like a quote for…");

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s talk"
            intro="Call, WhatsApp or send us a request. We usually respond the same day."
          />
          <ul className="mt-10 space-y-5">
            {s.phone && (
              <li className="flex gap-4">
                <Phone className="size-6 text-brand" aria-hidden />
                <span>{s.phone}</span>
              </li>
            )}
            {wa && (
              <li className="flex gap-4">
                <MessageCircle className="size-6 text-brand" aria-hidden />
                <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Chat on WhatsApp
                </a>
              </li>
            )}
            {s.email && (
              <li className="flex gap-4">
                <Mail className="size-6 text-brand" aria-hidden />
                <a href={`mailto:${s.email}`} className="underline">{s.email}</a>
              </li>
            )}
            {s.address && (
              <li className="flex gap-4">
                <MapPin className="size-6 text-brand" aria-hidden />
                <span className="whitespace-pre-line">{s.address}</span>
              </li>
            )}
          </ul>
          <SocialLinks settings={s} className="mt-8 text-brand" />
        </div>
        <div id="quote" className="scroll-mt-24">
          <QuoteForm division="general" showDivisionPicker />
        </div>
      </div>
    </Section>
  );
}
