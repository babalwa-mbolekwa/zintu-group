"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Album } from "@/lib/albums";

/**
 * Full-screen photo viewer. Uses the native <dialog> element, so Esc closes it,
 * focus stays inside, and the page behind can't be clicked.
 * Arrow keys, on-screen buttons and swiping move between photos.
 */
export function Lightbox({ album, onClose }: { album: Album; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [i, setI] = useState(0);
  const count = album.photos.length;
  const photo = album.photos[i];

  const next = useCallback(() => setI((n) => (n + 1) % count), [count]);
  const prev = useCallback(() => setI((n) => (n - 1 + count) % count), [count]);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden"; // stop the page scrolling behind
    return () => {
      document.body.style.overflow = "";
      dialog?.close();
    };
  }, []);

  // Preload the neighbouring photos so moving between them feels instant
  const neighbours = count > 1 ? [album.photos[(i + 1) % count], album.photos[(i - 1 + count) % count]] : [];

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${album.title} — photo ${i + 1} of ${count}`}
      onClose={onClose}
      onCancel={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 text-white backdrop:bg-black/80"
    >
      <div className="flex h-full flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-semibold">{album.title}</p>
            {album.meta && <p className="truncate text-sm text-white/60">{album.meta}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-sm tabular-nums text-white/70">
              {i + 1} / {count}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Close"
              autoFocus
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Photo */}
        <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <Image
            key={photo.full}
            src={photo.full}
            alt={photo.caption || `${album.title}, photo ${i + 1}`}
            fill
            priority
            unoptimized={photo.preOptimized}
            sizes="100vw"
            className="pointer-events-none object-contain p-2 sm:p-6"
          />
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 hover:bg-black/70 sm:left-6"
                aria-label="Previous photo"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={next}
                className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 hover:bg-black/70 sm:right-6"
                aria-label="Next photo"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </div>

        {/* Caption + thumbnails */}
        <div className="px-4 pb-4 sm:px-6">
          {photo.caption && <p className="mb-3 text-center text-sm text-white/80">{photo.caption}</p>}
          {count > 1 && (
            <ul className="flex justify-center gap-2 overflow-x-auto pb-1">
              {album.photos.map((p, n) => (
                <li key={p.thumb + n} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setI(n)}
                    aria-label={`Show photo ${n + 1}`}
                    aria-current={n === i}
                    className={`relative block h-12 w-16 overflow-hidden rounded-md transition-opacity ${
                      n === i ? "ring-2 ring-white" : "opacity-50 hover:opacity-90"
                    }`}
                  >
                    <Image src={p.thumb} alt="" fill sizes="64px" unoptimized={p.preOptimized} className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Same size settings as the main photo, so the browser caches exactly the file it will show next */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-0">
        {neighbours.map((p, n) => (
          <Image key={n + p.full} src={p.full} alt="" fill sizes="100vw" unoptimized={p.preOptimized} loading="eager" />
        ))}
      </div>
    </dialog>
  );
}
