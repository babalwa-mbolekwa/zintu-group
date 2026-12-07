import { siFacebook, siInstagram, siTiktok, siWhatsapp } from "simple-icons";
import clsx from "clsx";
import type { SiteSettings } from "@/lib/types";
import { whatsappLink } from "@/lib/site";

/** Shows an icon for each social link / WhatsApp number that has been filled in. */
export function SocialLinks({ settings, className }: { settings: SiteSettings; className?: string }) {
  const links = [
    {
      label: "WhatsApp",
      icon: siWhatsapp,
      href: whatsappLink(settings.whatsappNumber, "Hi Zintu Group, I’d like to find out more about…"),
    },
    { label: "Facebook", icon: siFacebook, href: settings.facebookUrl },
    { label: "Instagram", icon: siInstagram, href: settings.instagramUrl },
    { label: "TikTok", icon: siTiktok, href: settings.tiktokUrl },
  ].filter((l) => l.href);

  if (links.length === 0) return null;

  return (
    <ul className={clsx("flex items-center gap-3", className)}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href!}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Zintu Group on ${l.label}`}
            className="grid size-10 place-items-center rounded-full bg-current/10 transition-colors hover:bg-current/20"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
              <path d={l.icon.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}