import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui";
import { AlbumGallery } from "@/components/AlbumGallery";
import { CtaBand } from "@/components/blocks";
import { getProjects } from "@/lib/content";
import { toAlbums } from "@/lib/albums";

export const metadata: Metadata = {
  title: "Gallery — Events & Construction Projects",
  description:
    "Photos of events set up by Zintu Events and building projects by Zintu Construction in Sterkspruit and the Eastern Cape.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [events, construction] = await Promise.all([getProjects("events"), getProjects("construction")]);
  // Newest first across both divisions
  const albums = toAlbums(
    [...events, ...construction].sort((a, b) =>
      (b.date ?? String(b.year ?? "")).localeCompare(a.date ?? String(a.year ?? "")),
    ),
  );

  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Gallery"
          title="Our work in pictures"
          intro="Events we’ve set up and buildings we’ve built across the Eastern Cape. Tap an album to see the photos."
        />
        <div className="mt-10">
          <AlbumGallery albums={albums} showFilter />
        </div>
      </Section>
      <CtaBand
        title="Like what you see?"
        text="Tell us about your event or project and we’ll get back to you, usually the same day."
        href="/contact#quote"
        label="Request a quote"
      />
    </>
  );
}
