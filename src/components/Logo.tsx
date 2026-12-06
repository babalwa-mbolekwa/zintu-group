import Image from "next/image";
import Link from "next/link";

/**
 * Horizontal Zintu Group logo.
 * `onPhoto` = version for the hero photos: black Z with a thin white edge and white "ZINTU".
 */
export function Logo({ onPhoto = false }: { onPhoto?: boolean }) {
  return (
    <Link href="/" className="flex items-center" aria-label="Zintu Group home">
      {onPhoto ? (
        <Image
          src="/images/zintu-logo-horizontal-hero.png"
          alt="Zintu Group"
          width={687}
          height={240}
          priority
          className="h-10 w-auto sm:h-12"
        />
      ) : (
        <Image
          src="/images/zintu-logo-horizontal.png"
          alt="Zintu Group"
          width={709}
          height={240}
          priority
          className="h-10 w-auto sm:h-12"
        />
      )}
    </Link>
  );
}