import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { getSettings } from "@/lib/content";
import { DIVISION_INFO, DIVISIONS } from "@/lib/site";
import { Container } from "./ui";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export async function Footer() {
  "use cache";
  cacheLife("days");
  cacheTag("sanity");
  const s = await getSettings();
  return (
    <footer className="mt-auto bg-brand-dark text-white/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="dark" />
          <p className="mt-2 text-sm leading-relaxed italic">&quot;{s.tagline}&quot;</p>
          <SocialLinks settings={s} className="mt-4 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Our services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {DIVISIONS.map((d) => (
              <li key={d}>
                <Link href={DIVISION_INFO[d].href} className="hover:text-white">
                  {DIVISION_INFO[d].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About us</Link></li>
            <li><Link href="/tenders" className="hover:text-white">Tenders & compliance</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Get in touch</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {s.phone && <li>{s.phone}</li>}
            {s.email && (
              <li>
                <a href={`mailto:${s.email}`} className="hover:text-white">{s.email}</a>
              </li>
            )}
            {s.address && <li className="whitespace-pre-line">{s.address}</li>}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {s.companyName}. All rights reserved.</p>
          {s.cipcNumber && <p>Reg. no. {s.cipcNumber}</p>}
        </Container>
      </div>
    </footer>
  );
}
