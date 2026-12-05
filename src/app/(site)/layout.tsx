import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/blocks";
import { getSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const s = await getSettings();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: s.companyName,
          url: SITE_URL,
          email: s.email,
          address: { "@type": "PostalAddress", addressLocality: "Sterkspruit", addressRegion: "Eastern Cape", addressCountry: "ZA" },
          subOrganization: [
            { "@type": "Organization", name: "Zintu Events", url: `${SITE_URL}/events` },
            { "@type": "Organization", name: "Zintu Construction", url: `${SITE_URL}/construction` },
            { "@type": "Organization", name: "Zintu Tech", url: `${SITE_URL}/tech` },
          ],
        }}
      />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
