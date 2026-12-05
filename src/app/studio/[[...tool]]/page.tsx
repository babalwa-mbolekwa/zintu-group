/**
 * Sanity Studio — where Zintu staff edit the website content.
 * Visit /studio and sign in with a Sanity account that has been invited to the project.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto max-w-xl p-10">
        <h1 className="text-2xl font-bold">Sanity is not connected yet</h1>
        <p className="mt-3 text-muted">
          Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> to your <code>.env.local</code> (see README) and restart the dev
          server to use the content editor here.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
