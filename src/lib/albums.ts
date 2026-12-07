import type { Division, Project } from "./types";
import { imageUrl } from "@/sanity/image";

export type AlbumPhoto = {
  /** Small, cropped version for the album cover / grid */
  thumb: string;
  /** Large version for the full-screen viewer */
  full: string;
  caption?: string;
  /** Sanity already resizes/compresses its images, so Next.js doesn't need to again */
  preOptimized: boolean;
};

export type Album = {
  id: string;
  division: Division;
  title: string;
  meta: string;
  summary?: string;
  photos: AlbumPhoto[];
};

const dateFormat = new Intl.DateTimeFormat("en-ZA", { month: "long", year: "numeric", timeZone: "UTC" });

/** Turns projects from Sanity (or the sample content) into albums ready for the gallery. */
export function toAlbums(projects: Project[]): Album[] {
  return projects.map((p) => {
    const sanityPhotos: AlbumPhoto[] = (p.images ?? []).flatMap((img) => {
      const thumb = imageUrl(img, 800, 600);
      const full = imageUrl(img, 2000);
      return thumb && full ? [{ thumb, full, caption: img.caption, preOptimized: true }] : [];
    });
    const localPhotos: AlbumPhoto[] = (p.localPhotos ?? []).map((src) => ({ thumb: src, full: src, preOptimized: false }));

    const when = p.date ? dateFormat.format(new Date(p.date)) : p.year ? String(p.year) : undefined;
    return {
      id: p._id,
      division: p.division,
      title: p.title,
      meta: [p.location, when, p.clientType].filter(Boolean).join(" · "),
      summary: p.summary,
      photos: sanityPhotos.length > 0 ? sanityPhotos : localPhotos,
    };
  });
}
