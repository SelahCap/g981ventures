# Deployment (Netlify, free plan)

The site is a fully static export (`out/`): no server, no functions, no database, no paid add-ons.
Everything below fits Netlify's free plan, free Cloudflare DNS and free email forwarding. The only fixed cost is the domain renewal.

## Environments (already set in `netlify.toml`)
| Context | `SITE_MODE` | `ALLOW_INDEXING` |
|---|---|---|
| Production (`main`) | `holding` | `false` |
| Deploy previews / branch deploys | `site` | `false` |

**Launch:** in `netlify.toml`, set production to `SITE_MODE = "site"` and `ALLOW_INDEXING = "true"`, commit, push. Netlify rebuilds automatically.
To review the full site before launch, open `/preview` on the production URL, or push a branch and use its branch deploy.

## Connect the repo (one time, ~5 minutes)
1. Netlify → **Add new project → Import an existing project → GitHub** → choose `SelahCap/g981ventures`.
2. Netlify reads `netlify.toml`; leave build settings as detected (build `npm run build`, publish `out`). Deploy.
3. **Domain management → Add a domain** → `g981ventures.com` (add `www` too; `netlify.toml` redirects it to the apex).
4. DNS, either:
   - **Netlify DNS** (simplest): point the registrar's nameservers to the ones Netlify shows. Free.
   - **Cloudflare DNS** (free): `CNAME @ <your-site>.netlify.app` (Cloudflare flattens it) and `CNAME www <your-site>.netlify.app`, proxy **off** (grey cloud) so Netlify can issue the certificate.
5. **HTTPS**: Netlify issues a free Let's Encrypt certificate automatically. Turn on *Force HTTPS* if offered.
6. Optional: Site configuration → Build & deploy → set *Deploy previews* to "Don't deploy" or keep, as you prefer. Netlify adds `X-Robots-Tag: noindex` to preview URLs as well.

Keep costs at zero: don't enable paid add-ons (Analytics, Forms, Identity, large media). The site uses none of them.

## Email (before setting `site.emailLive = true`)
Cheapest path: **Cloudflare Email Routing** (free) forwards `contact@g981ventures.com` to an existing inbox. Requires the domain's DNS on Cloudflare.
Whatever provider you use, publish:
- **SPF**: `v=spf1 include:<provider> -all`
- **DKIM**: the provider's key
- **DMARC**: `_dmarc TXT "v=DMARC1; p=quarantine; rua=mailto:<address>"`, move to `p=reject` once reports are clean.

## Notes
- Security headers and the CSP live in `netlify.toml` (`next.config` headers don't apply to static exports).
- CSP allows `'unsafe-inline'` scripts because Next.js inlines hydration data in static exports. No third-party origins are used.
