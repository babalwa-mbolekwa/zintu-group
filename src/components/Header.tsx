"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import clsx from "clsx";
import { Container } from "./ui";
import { Logo } from "./Logo";

const NAV = [
  { href: "/events", label: "Events" },
  { href: "/construction", label: "Construction" },
  { href: "/tech", label: "Tech" },
  { href: "/about", label: "About" },
  { href: "/tenders", label: "Tenders" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

/**
 * Solid menu by default. On pages with a photo hero (data-hero), the `on-hero:` styles
 * (defined in globals.css) make it float transparently over the photo with white text.
 * The address is only used to underline the current page.
 */
export function Header() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const closeMobileMenu = () => mobileMenu.current?.removeAttribute("open");

  // Close the mobile menu when tapping anywhere outside it, or pressing Esc
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (mobileMenu.current?.open && !mobileMenu.current.contains(e.target as Node)) closeMobileMenu();
    };
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && closeMobileMenu();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="relative z-40 w-full border-b border-line bg-paper text-ink on-hero:absolute on-hero:inset-x-0 on-hero:top-0 on-hero:border-transparent on-hero:bg-transparent on-hero:text-white">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "text-sm font-medium text-muted transition-colors hover:text-ink on-hero:text-white/80 on-hero:hover:text-white",
                  active && "text-ink underline underline-offset-8 on-hero:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/contact#quote"
          className="hidden rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark lg:inline-flex on-hero:bg-white on-hero:text-brand on-hero:hover:bg-paper"
        >
          Get a quote
        </Link>

        {/* Mobile menu: works without JavaScript */}
        <details ref={mobileMenu} className="group relative lg:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-line bg-white on-hero:border-white/30 on-hero:bg-white/10 on-hero:backdrop-blur [&::-webkit-details-marker]:hidden">
            <Menu className="size-5" aria-hidden />
            <span className="sr-only">Open menu</span>
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-60 rounded-2xl border border-line bg-white p-2 text-ink shadow-xl">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMobileMenu} className="block rounded-lg px-4 py-3 font-medium hover:bg-paper">
                {item.label}
              </Link>
            ))}
            <Link href="/contact#quote" onClick={closeMobileMenu} className="mt-1 block rounded-lg bg-brand px-4 py-3 text-center font-semibold text-white">
              Get a quote
            </Link>
          </nav>
        </details>
      </Container>
    </header>
  );
}