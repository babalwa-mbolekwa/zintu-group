import Link from "next/link";

/** Placeholder wordmark — swap for the real Zintu Group logo when it's ready. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex flex-col leading-none" aria-label="Zintu Group home">
      <span className={`text-xl font-extrabold tracking-wide ${light ? "text-white" : "text-ink"}`}>ZINTU</span>
      <span className={`text-[0.65rem] font-semibold tracking-[0.5em] ${light ? "text-white/70" : "text-brand"}`}>GROUP</span>
    </Link>
  );
}
