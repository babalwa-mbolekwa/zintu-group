"use client";

import Link from "next/link";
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

/** Pages that start with a full-width photo hero: the menu floats transparently on top of it. */
const OVERLAY_PAGES = ["/", "/events", "/construction", "/tech"];

export function Header() {
  const pathname = usePathname();
  const overlay = OVERLAY_PAGES.includes(pathname);

  return (
    <header
      className={clsx(
        "z-40 w-full",
        overlay ? "absolute inset-x-0 top-0 text-white" : "relative border-b border-line bg-paper text-ink",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo onPhoto={overlay} />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "text-sm font-medium transition-colors",
                  overlay ? "text-white/80 hover:text-white" : "text-muted hover:text-ink",
                  active && (overlay ? "text-white underline underline-offset-8" : "text-ink underline underline-offset-8"),
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/contact#quote"
          className={clsx(
            "hidden rounded-full px-6 py-3 text-sm font-semibold transition-colors lg:inline-flex",
            overlay ? "bg-white text-brand hover:bg-paper" : "bg-brand text-white hover:bg-brand-dark",
          )}
        >
          Get a quote
        </Link>

        {/* Mobile menu: works without JavaScript */}
        <details className="group relative lg:hidden">
          <summary
            className={clsx(
              "flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border [&::-webkit-details-marker]:hidden",
              overlay ? "border-white/30 bg-white/10 backdrop-blur" : "border-line bg-white",
            )}
          >
            <Menu className="size-5" aria-hidden />
            <span className="sr-only">Open menu</span>
          </summary>
          <nav aria-label="Mobile" className="absolute right-0 mt-2 w-60 rounded-2xl border border-line bg-white p-2 text-ink shadow-xl">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-lg px-4 py-3 font-medium hover:bg-paper">
                {item.label}
              </Link>
            ))}
            <Link href="/contact#quote" className="mt-1 block rounded-lg bg-brand px-4 py-3 text-center font-semibold text-white">
              Get a quote
            </Link>
          </nav>
        </details>
      </Container>
    </header>
  );
}
