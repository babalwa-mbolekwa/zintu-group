import { ShieldCheck, MapPin, Users, Clock } from "lucide-react";
import { Container, Section, SectionHeading, ButtonLink, Eyebrow } from "@/components/ui";
import { DivisionCards, CtaBand } from "@/components/blocks";
import { getSettings, getTestimonials } from "@/lib/content";

export default async function HomePage() {
  const [s, testimonials] = await Promise.all([getSettings(), getTestimonials()]);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark text-white">
        <div
          aria-hidden
          className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-gold/20 blur-3xl"
        />
        <Container className="relative py-20 sm:py-28">
          <Eyebrow>From Sterkspruit, for the Eastern Cape</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            One group. Three companies. Built on community.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Zintu Group brings together event hire, construction and technology — serving families, businesses,
            municipalities and government departments across the Eastern Cape and beyond.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact#quote" variant="light">
              Get a quote
            </ButtonLink>
            <ButtonLink href="/tenders" className="border border-white/30 bg-transparent hover:bg-white/10">
              Tenders & compliance
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Our companies"
          title="Everything you need, from one trusted name"
          intro="Choose a division to see what we offer."
        />
        <DivisionCards />
      </Section>

      <section className="border-y border-line bg-white">
        <Container className="grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MapPin, title: "Local roots", text: "Proudly based in Sterkspruit, serving the whole Eastern Cape." },
            { icon: ShieldCheck, title: "Tender-ready", text: "Registered, CSD-listed and compliant for public sector work." },
            { icon: Users, title: "Local jobs", text: "We hire and train people from the communities we serve." },
            { icon: Clock, title: "Reliable", text: "On time, on budget, and we pick up the phone." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon className="size-7 text-gold" aria-hidden />
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      {testimonials.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Testimonials" title="What our clients say" />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <li key={t._id} className="rounded-2xl border border-line bg-white p-6">
                <p className="text-lg">“{t.quote}”</p>
                {t.name && <p className="mt-4 text-sm font-semibold text-muted">— {t.name}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Areas we serve"
            title="Rooted locally, ready to travel"
            intro="We regularly work in and around these areas. Further afield? Ask us."
          />
          <ul className="flex flex-wrap gap-3">
            {s.serviceAreas?.map((area) => (
              <li key={area} className="rounded-full border border-line bg-white px-5 py-2.5 font-medium">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand
        title="Planning an event or a project?"
        text="Tell us what you need and we’ll get back to you, usually the same day."
        href="/contact#quote"
        label="Request a quote"
      />
    </>
  );
}
