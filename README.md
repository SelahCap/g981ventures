# G981 Ventures — g981ventures.com

*Built for generations.*

The corporate storytelling website and pre-launch holding page for G981 Ventures Sdn. Bhd.
Next.js (App Router) + TypeScript + Tailwind CSS 4, exported as a fully static site and hosted on Netlify's free plan.

## Quick start

```bash
npm install
cp .env.example .env.local      # choose holding page or full site
npm run dev                     # http://localhost:3000
npm run build                   # static output in ./out
```

| Route | What it shows |
|---|---|
| `/` | Holding page **or** full site, set by `NEXT_PUBLIC_SITE_MODE` |
| `/preview` | Always the full site (noindex), for review before launch |
| `/holding` | Always the holding page (noindex) |
| `/privacy` | Privacy policy (**draft, needs legal review**) |

## Environment variables

| Variable | Values | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_MODE` | `holding` (default) / `site` | What `/` renders |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` / anything else | Only `true` allows search indexing. Everywhere else: `noindex` + `robots.txt` Disallow |
| `NEXT_PUBLIC_SITE_URL` | `https://g981ventures.com` | Canonical URLs, sitemap, Open Graph |

## Editing content

**All words live in [`src/content/site.ts`](src/content/site.ts).** Components never hold copy.

- **Copy for any section**: edit the matching export (`hero`, `story`, `philosophy`, `enterprises`, `legacy`, `letter`, `contact`, `footer`).
- **Add an enterprise**: add an object to `enterprises.items`. Leave `url` empty to hide the link until it is verified. Set `verified: true` once the description, ownership wording and regulatory terms are confirmed.
- **Company registration number**: replace `site.registrationNumber`.
- **Email link**: set `site.emailLive = true` once the mailbox and SPF/DKIM/DMARC are live. Until then the address shows as plain text.
- **Photography**: set `src` on an entry in `images` (put files in `public/images/`, AVIF or WebP, see `docs/ASSETS.md`). While `src` is `null` a clearly labelled placeholder panel renders.
- **SEO text**: `seo` export. Organisation structured data is built in `src/app/layout.tsx`.

## Design system

Tokens are defined once in [`src/app/globals.css`](src/app/globals.css) (`@theme`). See [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).

## Project structure

```
src/
  app/            layout, routes, robots, sitemap, OG image, favicon
  components/     Header, Footer, Wordmark, ImageFrame, HoldingPage, FullSite
    sections/     Hero, Story, Philosophy, Enterprises, Legacy, Letter, Contact
  content/site.ts all copy, links, placeholders
  assets/fonts/   Cormorant Garamond (OFL) used only for the social image
docs/             design system, assets, deployment, pre-launch checklist
netlify.toml      build, environments, security headers, CSP, redirects
```

JavaScript on the client is limited to the header (sticky state, active section, mobile menu) and one IntersectionObserver for reveal animations. No analytics, cookies or third-party scripts. Fonts are self-hosted by `next/font`.

## Deployment

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
