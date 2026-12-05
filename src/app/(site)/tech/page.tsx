import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui";
import { DivisionHero, ServiceGrid, ProjectGrid, JsonLd } from "@/components/blocks";
import { QuoteForm } from "@/components/QuoteForm";
import { getProjects, getServices } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zintu Tech — Websites, Apps & SEO in the Eastern Cape",
  description:
    "Websites, web apps, mobile apps and SEO for businesses, schools, churches and government in Sterkspruit and the Eastern Cape.",
  alternates: { canonical: "/tech" },
};

const STEPS = [
  { title: "Talk", text: "We learn about your business, your customers and what you need." },
  { title: "Plan & design", text: "You see how it will look and work before we build." },
  { title: "Build", text: "Fast, mobile-first and easy for your team to update." },
  { title: "Launch & grow", text: "We put you on Google, then support and improve over time." },
];

export default async function TechPage() {
  const [services, projects] = await Promise.all([getServices("tech"), getProjects("tech")]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Zintu Tech",
          url: `${SITE_URL}/tech`,
          parentOrganization: { "@type": "Organization", name: "Zintu Group" },
          areaServed: "South Africa",
        }}
      />
      <DivisionHero
        division="tech"
        title="Websites and apps that bring you customers."
        intro="Zintu Tech builds modern websites, web apps and mobile apps — and makes sure people can find you on Google."
        primaryCta={{ href: "#quote", label: "Start a project" }}
      />

      <Section>
        <SectionHeading eyebrow="Services" eyebrowClass="text-tech" title="What we do" />
        <ServiceGrid services={services} division="tech" />
      </Section>

      <Section className="border-y border-line bg-white">
        <SectionHeading eyebrow="How we work" eyebrowClass="text-tech" title="Simple, clear, no jargon" />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="grid size-10 place-items-center rounded-full bg-tech-soft font-bold text-tech">{i + 1}</span>
              <h3 className="mt-4 font-bold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {projects.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Portfolio" eyebrowClass="text-tech" title="Recent work" />
          <ProjectGrid projects={projects} division="tech" />
        </Section>
      )}

      <Section id="quote" className="scroll-mt-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow="Start a project"
            eyebrowClass="text-tech"
            title="Tell us what you’re building"
            intro="A few details are enough to get started. We’ll come back with ideas and a quote."
          />
          <QuoteForm division="tech" dateLabel="Ideal launch date" />
        </div>
      </Section>
    </>
  );
}
