import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId, isSanityConfigured } from "./env";
import type { SanityImage } from "@/lib/types";

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

/** Returns a resized, compressed image URL, or null when there is no image. */
export function imageUrl(image: SanityImage | undefined, width = 800, height?: number) {
  if (!builder || !image?.asset) return null;
  let b = builder.image(image).width(width).auto("format").quality(75);
  if (height) b = b.height(height).fit("crop");
  return b.url();
}
