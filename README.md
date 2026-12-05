# Zintu Group website

Group website for **Zintu Group (Pty) Ltd** with three divisions: **Zintu Events**, **Zintu Construction** and **Zintu Tech**.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Sanity (embedded Studio at `/studio`) · Resend (quote emails) · Zod

## Pages

| Route | What it is |
|---|---|
| `/` | Group home: divisions, why Zintu, areas served |
| `/events` | Packages, hire catalogue with quantity picker → quote request |
| `/construction` | Services, CIDB/safety, projects, quote form |
| `/tech` | Services, process, portfolio, project form |
| `/about` | Story (placeholder text to replace) and values |
| `/tenders` | Compliance details and company profile PDF for procurement officers |
| `/contact` | Contact details and a general quote form with a division picker |
| `/studio` | Sanity Studio, where staff edit content |

## 1. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Until Sanity is connected, the site shows **sample content** from `src/lib/fallback-data.ts`. Quote requests are printed in the terminal until email is set up.

## 2. Connect Sanity (content editing)

1. Create a free account at sanity.io using the Zintu admin email.
2. Run `npx sanity@latest init --env` in this folder, or create a project at sanity.io/manage. Choose dataset `production`.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID`.
4. In sanity.io/manage → **API → CORS origins**, add `http://localhost:3000` and `https://zintugroup.co.za` (allow credentials).
5. Restart `npm run dev` and open `/studio`.
6. Fill in **Company details** first, then add hire items, packages, services and projects.
7. Invite your brother and staff under sanity.io/manage → **Members**. Give staff the *Editor* role.

> Once Sanity is connected, the site shows **only** what's in the Studio. Sample content disappears, so add real content before you go live.

### Auto-update when staff publish

In sanity.io/manage → **API → Webhooks**, add:
- URL: `https://zintugroup.co.za/api/revalidate`
- Trigger on: create, update, delete
- Secret: a long random string, also set as `SANITY_REVALIDATE_SECRET`

Without the webhook, content still refreshes about every hour.

## 3. Quote form emails (Resend)

1. Create an account at resend.com and verify the domain `zintugroup.co.za`. This means adding the DNS records Resend gives you in HostAfrica → **Manage DNS**.
2. Set `RESEND_API_KEY`, `QUOTE_TO_EMAIL` and `QUOTE_FROM_EMAIL` in your environment.

## 4. Deploy

Works on Netlify, Cloudflare or Vercel. Vercel's free Hobby plan is for non-commercial use only, so a business site there needs Vercel Pro.

1. Push this repo to the **Zintu Group GitHub organisation**.
2. Import it on your host and add the environment variables from `.env.example`.
3. Add the custom domain `zintugroup.co.za` (and `www`) on the host.
4. In HostAfrica → **Manage DNS**, add the records your host shows you (usually an A record for `@` and a CNAME for `www`).

## Where to change things

- **Brand colours and font:** `src/app/globals.css` (`@theme` block)
- **Logo:** `src/components/Logo.tsx` (placeholder "Z" wordmark)
- **Division names and blurbs:** `src/lib/site.ts`
- **Hire categories:** `src/lib/categories.ts`
- **Content model (Studio fields):** `src/sanity/schemaTypes/`
- **Studio sidebar layout:** `src/sanity/structure.ts`
- **About page story:** `src/app/(site)/about/page.tsx`

## Before launch checklist

- [ ] Replace every `[placeholder]`: phone, address, CIPC, CSD, B-BBEE, CIDB, About story
- [ ] Add the WhatsApp number in Company details. The floating WhatsApp button appears automatically.
- [ ] Upload the company profile PDF
- [ ] Add real photos for hire items and projects
- [ ] Real logo and brand colours
- [ ] Google Search Console: submit `https://zintugroup.co.za/sitemap.xml`
- [ ] Google Business Profile for each division
- [ ] Add spam protection to forms (e.g. Cloudflare Turnstile) if spam appears. A honeypot is already in place.

## Later (Phase 2)

Online booking with live availability: Supabase (bookings and stock) + staff dashboard + PayFast/Yoco deposits. The catalogue already stores `quantityAvailable` for this.
