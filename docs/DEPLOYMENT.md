# Deployment

## Environments
| Env | Vercel | `SITE_MODE` | `ALLOW_INDEXING` |
|---|---|---|---|
| Preview (every branch/PR) | Preview deployments | `site` | unset (noindex) |
| Production, pre-launch | Production on `main` | `holding` | `true` once the holding page is live and you want it findable, otherwise unset |
| Production, launch | Production on `main` | `site` | `true` |

Switching from holding page to full site is a single env-var change and redeploy.
Also enable Vercel **Deployment Protection** on previews so staging is private.

## Steps
1. Push the repo to GitHub, import it in Vercel (framework: Next.js, build `npm run build`).
2. Set the env vars above for Production and Preview.
3. Add `g981ventures.com` and `www.g981ventures.com` in Vercel → Domains; redirect `www` → apex.
4. **Cloudflare DNS** (if used): `A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`, proxy status **DNS only** (grey cloud) so Vercel issues certificates. SSL mode Full (strict) if you later proxy.
5. HTTPS is enforced by Vercel; HSTS, CSP and other headers come from `vercel.json`.
6. Email (before setting `site.emailLive = true`): configure the mailbox provider's MX, **SPF** (`v=spf1 include:<provider> -all`), **DKIM** (provider key), **DMARC** (`_dmarc TXT "v=DMARC1; p=quarantine; rua=mailto:<address>"`, move to `p=reject` once clean).

## Notes
- Static export: there is no server. Security headers must stay in `vercel.json` (or the CDN) — `next.config` headers do not apply to `output: "export"`.
- CSP allows `'unsafe-inline'` scripts because Next.js inlines hydration data in static exports. There are no third-party origins.
