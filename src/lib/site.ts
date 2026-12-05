import type { Division } from "./types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://zintugroup.co.za";

export const DIVISION_INFO: Record<
  Division,
  { name: string; href: string; short: string; blurb: string; accent: string; accentSoft: string; accentText: string }
> = {
  events: {
    name: "Zintu Events",
    href: "/events",
    short: "Events",
    blurb: "Tents, chairs, tables, mobile toilets, mobile fridges and sound systems for funerals, weddings, community and government events.",
    accent: "bg-events",
    accentSoft: "bg-events-soft",
    accentText: "text-events",
  },
  construction: {
    name: "Zintu Construction",
    href: "/construction",
    short: "Construction",
    blurb: "Residential building, renovations, civil works and public infrastructure across the Eastern Cape.",
    accent: "bg-construction",
    accentSoft: "bg-construction-soft",
    accentText: "text-construction",
  },
  tech: {
    name: "Zintu Tech",
    href: "/tech",
    short: "Tech",
    blurb: "Websites, web apps, mobile apps and SEO that help local businesses and organisations get found and grow.",
    accent: "bg-tech",
    accentSoft: "bg-tech-soft",
    accentText: "text-tech",
  },
};

export const DIVISIONS: Division[] = ["events", "construction", "tech"];

export function formatRand(value?: number) {
  if (value == null) return null;
  return `R${value.toLocaleString("en-ZA")}`;
}

/** Builds a wa.me click-to-chat link with a pre-filled message. */
export function whatsappLink(number: string | undefined, message: string) {
  if (!number) return null;
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
