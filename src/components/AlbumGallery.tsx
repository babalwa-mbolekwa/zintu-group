"use client";

import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import clsx from "clsx";
import type { Album } from "@/lib/albums";
import { Lightbox } from "./Lightbox";

const ACCENT = {
  events: { soft: "bg-events-soft", text: "text-events", active: "border-events bg-events text-white", hover: "hover:border-events" },
  construction: {
    soft: "bg-construction-soft",
    text: "text-construction",
    active: "border-construction bg-construction text-white",
    hover: "hover:border-construction",
  },
  tech: { soft: "bg-tech-soft", text: "text-tech", active: "border-tech bg-tech text-white", hover: "hover:border-tech" },
};

const FILTERS = [
  { value: "all", label: "All" },
  { value: "events", label: "Events" },
  { value: "construction", label: "Construction" },
] as const;

/**
 * Grid of photo albums. Clicking an album opens its photos full-screen.
 * `showFilter` adds All / Events / Construction tabs (used on the Gallery page).
 */
export function AlbumGallery({ albums, showFilter = false }: { albums: Album[]; showFilter?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  const [open, setOpen] = useState<Album | null>(null);

  const visible = filter === "all" ? albums : albums.filter((a) => a.division === filter);

  return (
    <div>
      {showFilter && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter albums">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={clsx(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === f.value ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="text-muted">Photos coming soon.</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((album) => {
            const accent = ACCENT[album.division];
            const cover = album.photos[0];
            const hasPhotos = album.photos.length > 0;
            return (
              <li key={album.id}>
                <button
                  type="button"
                  disabled={!hasPhotos}
                  onClick={() => setOpen(album)}
                  className="group block w-full overflow-hidden rounded-2xl border border-line bg-white text-left transition-shadow enabled:hover:shadow-lg disabled:cursor-default"
                  aria-label={hasPhotos ? `View ${album.photos.length} photos: ${album.title}` : undefined}
                >
                  <div className={clsx("relative aspect-[4/3] overflow-hidden", accent.soft)}>
                    {cover ? (
                      <Image
                        src={cover.thumb}
                        alt=""
                        fill
                        unoptimized={cover.preOptimized}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className={clsx("grid h-full place-items-center text-sm font-medium", accent.text)}>
                        Photos coming soon
                      </div>
                    )}
                    {hasPhotos && (
                      <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        <Images className="size-3.5" aria-hidden /> {album.photos.length}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold">{album.title}</h3>
                    {album.meta && <p className="mt-1 text-sm text-muted">{album.meta}</p>}
                    {album.summary && <p className="mt-3 line-clamp-2 text-sm text-muted">{album.summary}</p>}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {open && <Lightbox album={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
