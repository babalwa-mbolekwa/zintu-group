import Image from "next/image";
import clsx from "clsx";

/**
 * Full-bleed hero photo with a dark overlay so white text and the transparent menu stay readable.
 * Renders nothing when there is no image — the section's background colour shows instead.
 */
export function HeroBackground({ src, priority = false, blur = false }: { src?: string; priority?: boolean; blur?: boolean }) {
  if (!src) return null;
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={clsx("object-cover", blur && "scale-105 blur-[3px]")}
      />
      {/* Darken the photo; slightly stronger at the top (menu) and bottom (indicators) */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/40" />
      {/* Extra shade on the left, where the heading and text sit */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />   
    </div>
  );      
}
