import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui";
import { DivisionCards, CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "About Zintu Group",
  description: "Zintu Group is a family of companies founded in Sterkspruit, Eastern Cape, spanning events, construction and technology.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { title: "Community first", text: "We grew up here. Every job is a chance to create work and opportunity at home." },
  { title: "Do it properly", text: "Quality work, honest pricing and full compliance — every time." },
  { title: "Keep our word", text: "When we say we’ll be there, we’re there." },
  { title: "Grow together", text: "We train our people and build long-term partnerships with clients." },
];

export default function AboutPage() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="About us"
          title="Born in Sterkspruit. Growing across the Eastern Cape."
          intro="[TODO: Will write the Zintu Group story here: who founded it, when, why, and what the name means. Two or three short paragraphs.]"
        />
      </Section>

      <Section className="border-y border-line bg-white">
        <SectionHeading eyebrow="Our values" title="What we stand for" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {VALUES.map((v) => (
            <li key={v.title} className="rounded-2xl border border-line p-6">
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="The company" title="Our services" />
        <DivisionCards />
      </Section>

      <CtaBand title="Let’s work together" text="Whatever you’re planning, we’d love to hear about it." href="/contact" label="Contact us" />
    </>
  );
}
