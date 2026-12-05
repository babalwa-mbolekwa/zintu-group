import Link from "next/link";
import { Menu } from "lucide-react";
import { Container, ButtonLink } from "./ui";
import { Logo } from "./Logo";

const NAV = [
  { href: "/events", label: "Events" },
  { href: "/construction", label: "Construction" },
  { href: "/tech", label: "Tech" },
  { href: "/about", label: "About" },
  { href: "/tenders", label: "Tenders" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact#quote">Get a quote</ButtonLink>
        </div>

        {/* Mobile menu: works without JavaScript */}
        <details className="group relative lg:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-line bg-white [&::-webkit-details-marker]:hidden">
            <Menu className="size-5" aria-hidden />
            <span className="sr-only">Open menu</span>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-60 rounded-2xl border border-line bg-white p-2 shadow-xl"
          >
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
