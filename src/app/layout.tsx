import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zintu Group | Events, Construction & Tech — Sterkspruit, Eastern Cape",
    template: "%s | Zintu Group",
  },
  description:
    "Zintu Group is a Sterkspruit-born company serving the Eastern Cape through Zintu Events (tent, chair, toilet and sound hire), Zintu Construction and Zintu Tech.",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Zintu Group",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
