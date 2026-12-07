import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { DivisionHero, JsonLd } from "@/components/blocks";
import { AlbumGallery } from "@/components/AlbumGallery";
import { toAlbums } from "@/lib/albums";
import { HireCatalogue, type CatalogueItem } from "@/components/HireCatalogue";
import { getHireItems, getPackages, getProjects } from "@/lib/content";
import { HIRE_CATEGORIES } from "@/lib/categories";
import { formatRand, SITE_URL } from "@/lib/site";
import { imageUrl } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Zintu Events — Tent, Chair, Mobile Toilet & Sound Hire in Sterkspruit",
  description:
    "Hire tents, chairs, tables, mobile toilets, mobile fridges and sound systems for funerals, weddings, community and government events in Sterkspruit and the Eastern Cape.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const [items, packages, projects] = await Promise.all([getHireItems(), getPackages(), getProjects("events")]);

  const catalogue: CatalogueItem[] = items.map((i) => {
    const price = formatRand(i.priceFrom);
    return {
      id: i._id,
      name: i.name,
      category: i.category,
      categoryLabel: HIRE_CATEGORIES.find((c) => c.value === i.category)?.title ?? "Other",
      description: i.description,
      capacity: i.capacity,
      price: price ? `From ${price} ${i.priceUnit ?? ""}`.trim() : null,
      imageUrl: imageUrl(i.images?.[0], 800, 600),
      imageAlt: i.images?.[0]?.alt,
    };
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Zintu Events",
          url: `${SITE_URL}/events`,
          parentOrganization: { "@type": "Organization", name: "Zintu Group" },
          areaServed: ["Sterkspruit", "Eastern Cape"],
          description: "Event equipment hire: tents, chairs, tables, mobile toilets, mobile fridges and sound systems.",
        }}
      />
      <DivisionHero
        division="events"
        title="Tents, chairs, toilets & sound — delivered and set up."
        intro="From imigidi, funerals and weddings to imbizos and government launches, we supply and set up everything your event needs."
        primaryCta={{ href: "#catalogue", label: "Browse hire items" }}
      />

      <Section id="packages">
        <SectionHeading
          eyebrow="Packages"
          eyebrowClass="text-events"
          title="Popular packages"
          intro="Ready-made bundles that make planning easy. Every package can be adjusted."
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <li key={p._id} className="flex flex-col rounded-2xl border border-line bg-white p-6">
              <h3 className="text-xl font-bold">{p.name}</h3>
              {p.description && <p className="mt-2 text-muted">{p.description}</p>}
              {p.includes && (
                <ul className="mt-5 space-y-2 text-sm">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-events" aria-hidden /> {inc}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-auto pt-6 font-semibold">
                {p.priceFrom != null ? `From ${formatRand(p.priceFrom)}` : "Price on request"}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="catalogue" className="border-t border-line bg-white/60">
        <SectionHeading
          eyebrow="Hire catalogue"
          eyebrowClass="text-events"
          title="Pick what you need"
          intro="Add quantities, then send us a quote request. We’ll confirm availability and pricing."
        />
        <div className="mt-10">
          <HireCatalogue items={catalogue} categories={HIRE_CATEGORIES} />
        </div>
      </Section>

      {projects.length > 0 && (
        <Section id="gallery" className="scroll-mt-16">
          <SectionHeading
            eyebrow="Gallery"
            eyebrowClass="text-events"
            title="Events we’ve set up"
            intro="Tap an album to see the photos."
          />
          <div className="mt-10">
            <AlbumGallery albums={toAlbums(projects)} />
          </div>
        </Section>
      )}
    </>
  );
}
