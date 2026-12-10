import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import clsx from "clsx";
import type { Division, Project, Service } from "@/lib/types";
import { DIVISION_INFO, HERO_BG, HERO_IMAGES, formatRand } from "@/lib/site";
import { HeroBackground } from "./HeroBackground";
import { imageUrl } from "@/sanity/image";
import { Container, Eyebrow, ButtonLink } from "./ui";

export function DivisionHero({
  division,
  title,
  intro,
  primaryCta,
}: {
  division: Division;
  title: string;
  intro: string;
  primaryCta: { href: string; label: string };
}) {
  const info = DIVISION_INFO[division];
  const image = HERO_IMAGES[division];
  // Construction's orange reads well on black; the others use white buttons on their dark colour.
  const cta = division === "construction" ? "bg-construction text-white hover:brightness-110" : "bg-white text-ink hover:bg-paper";
  const eyebrow = division === "construction" ? "text-construction" : "text-white/70";
  return (
    <section data-hero className={clsx("relative overflow-hidden text-white", HERO_BG[division])}>
      <HeroBackground src={image} priority />
      <Container className="relative flex min-h-[460px] flex-col justify-center pb-20 pt-36 sm:min-h-[560px] sm:pt-40">
        <Eyebrow className={eyebrow}>{info.name}</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/80">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={primaryCta.href}
            className={clsx("inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition", cta)}
          >
            {primaryCta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function ServiceGrid({ services, division }: { services: Service[]; division: Division }) {
  const info = DIVISION_INFO[division];
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2">
      {services.map((s) => (
        <li key={s._id} className="rounded-2xl border border-line bg-white p-6">
          <span className={clsx("block h-1 w-10 rounded-full", info.accent)} />
          <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
          {s.description && <p className="mt-2 text-muted">{s.description}</p>}
          {s.startingFrom != null && <p className="mt-3 text-sm font-semibold">From {formatRand(s.startingFrom)}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ProjectGrid({ projects, division }: { projects: Project[]; division: Division }) {
  const info = DIVISION_INFO[division];
  if (projects.length === 0) return null;
  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => {
        const src = imageUrl(p.images?.[0], 800, 600);
        return (
          <li key={p._id} className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className={clsx("relative aspect-[4/3]", info.accentSoft)}>
              {src ? (
                <Image src={src} alt={p.images?.[0]?.alt || p.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              ) : (
                <div className={clsx("grid h-full place-items-center text-5xl font-extrabold opacity-20", info.accentText)}>Z</div>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-bold">{p.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                {p.location && (
                  <>
                    <MapPin className="size-3.5" aria-hidden /> {p.location}
                  </>
                )}
                {p.clientType && <span>· {p.clientType}</span>}
                {p.year && <span>· {p.year}</span>}
              </p>
              {p.summary && <p className="mt-3 text-sm text-muted">{p.summary}</p>}
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={clsx("mt-3 inline-flex items-center gap-1 text-sm font-semibold", info.accentText)}>
                  Visit site <ArrowRight className="size-3.5" />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function DivisionCards() {
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-3">
      {(Object.keys(DIVISION_INFO) as Division[]).map((d) => {
        const info = DIVISION_INFO[d];
        return (
          <li key={d}>
            <Link
              href={info.href}
              className={clsx("group flex h-full flex-col rounded-3xl p-8 transition-transform hover:-translate-y-1", info.accentSoft)}
            >
              <span className={clsx("grid size-12 place-items-center rounded-xl text-xl font-extrabold text-white", info.accent)}>
                {info.short[0]}
              </span>
              <h3 className="mt-6 text-2xl font-bold">{info.name}</h3>
              <p className="mt-3 flex-1 text-muted">{info.blurb}</p>
              <span className={clsx("mt-6 inline-flex items-center gap-1.5 font-semibold", info.accentText)}>
                Explore {info.short} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function CtaBand({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="bg-brand">
      <Container className="flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
          <p className="mt-2 text-white/75">{text}</p>
        </div>
        <ButtonLink href={href} variant="light">
          {label}
        </ButtonLink>
      </Container>
    </section>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
