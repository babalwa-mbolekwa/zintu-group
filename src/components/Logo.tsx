import Image from "next/image";
import Link from "next/link";

/**
 * Horizontal Zintu Group logo. Both versions are in the page; CSS shows the right one:
 * dark logo normally, the hero version (white "ZINTU", outlined Z) on pages with a photo hero.
 * In the footer, pass `variant="dark"` to always show the dark one.
 */
export function Logo({ variant = "auto" }: { variant?: "auto" | "dark" }) {
  return (
    <Link href="/" className="flex items-center" aria-label="Zintu Group home">
      <Image
        src="/images/zintu-logo-horizontal.png"
        alt="Zintu Group"
        width={709}
        height={240}
        priority
        className={variant === "auto" ? "h-10 w-auto sm:h-12 on-hero:hidden" : "h-10 w-auto sm:h-12"}
      />
      {variant === "auto" && (
        <Image
          src="/images/zintu-logo-horizontal-hero.png"
          alt="Zintu Group"
          width={687}
          height={240}
          priority
          className="hidden h-10 w-auto sm:h-12 on-hero:block"
        />
      )}
    </Link>
  );
}