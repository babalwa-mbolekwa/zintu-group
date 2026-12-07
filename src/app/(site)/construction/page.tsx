import type { Metadata } from "next";
import { HardHat, ClipboardCheck, Users } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { DivisionHero, ServiceGrid, CtaBand, JsonLd } from "@/components/blocks";
import { AlbumGallery } from "@/components/AlbumGallery";
import { toAlbums } from "@/lib/albums";
import { QuoteForm } from "@/components/QuoteForm";
import { getProjects, getServices, getSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zintu Construction — Building & Civil Works in the Eastern Cape",
  description:
    "Residential building, renovations, civil works and public infrastructure projects in Sterkspruit and the Eastern Cape. CIDB registered and tender-ready.",
  alternates: { canonical: "/construction" },
};

export default async function ConstructionPage() {
  const [services, projects, s] = await Promise.all([getServices("construction"), getProjects("construction"), getSettings()]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          name: "Zintu Construction",
          url: `${SITE_URL}/construction`,
          parentOrganization: { "@type": "Organization", name: "Zintu Group" },
          areaServed: "Eastern Cape",
        }}
      />
      <DivisionHero
        division="construction"
        title="Building homes, facilities and infrastructure that last."
        intro="Zintu Construction delivers residential, commercial and public sector projects across the Eastern Cape — with local labour and a focus on quality."
        primaryCta={{ href: "#quote", label: "Request a site visit" }}
      />

      <Section>
        <SectionHeading eyebrow="Services" eyebrowClass="text-construction" title="What we build" />
        <ServiceGrid services={services} division="construction" />
      </Section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3 sm:px-8">
          {[
            { icon: ClipboardCheck, title: "CIDB grading", text: s.cidbGrading || "Available on request" },
            { icon: HardHat, title: "Health & safety", text: "Safety files and site compliance for every project." },
            { icon: Users, title: "Local labour", text: "We employ and upskill people from the communities we build in." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon className="size-7 text-construction" aria-hidden />
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {projects.length > 0 && (
        <Section id="gallery" className="scroll-mt-16">
          <SectionHeading
            eyebrow="Our work"
            eyebrowClass="text-construction"
            title="Projects we’ve built"
            intro="Tap a project to see the photos."
          />
          <div className="mt-10">
            <AlbumGallery albums={toAlbums(projects)} />
          </div>
        </Section>
      )}

      <Section id="quote" className="scroll-mt-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow="Get a quote"
            eyebrowClass="text-construction"
            title="Tell us about your project"
            intro="Share a few details and we’ll arrange a call or site visit."
          />
          <QuoteForm division="construction" dateLabel="Preferred start date" />
        </div>
      </Section>

      <CtaBand
        title="Procurement officer?"
        text="Find our CSD number, B-BBEE level, CIDB grading and company profile in one place."
        href="/tenders"
        label="Tender documents"
      />
    </>
  );
}
