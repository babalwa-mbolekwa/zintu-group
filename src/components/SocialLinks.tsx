import { siFacebook, siInstagram, siTiktok } from "simple-icons";
import clsx from "clsx";
import type { SiteSettings } from "@/lib/types";

const NETWORKS = [
  { key: "facebookUrl", label: "Facebook", icon: siFacebook },
  { key: "instagramUrl", label: "Instagram", icon: siInstagram },
  { key: "tiktokUrl", label: "TikTok", icon: siTiktok },
] as const;

/** Shows an icon for each social link that has been filled in. */
export function SocialLinks({ settings, className }: { settings: SiteSettings; className?: string }) {
  const links = NETWORKS.filter((n) => settings[n.key]);
  if (links.length === 0) return null;

  return (
    <ul className={clsx("flex items-center gap-3", className)}>
      {links.map((n) => (
        <li key={n.key}>
          <a
            href={settings[n.key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Zintu Group on ${n.label}`}
            className="grid size-10 place-items-center rounded-full bg-current/10 transition-colors hover:bg-current/20"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
              <path d={n.icon.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}