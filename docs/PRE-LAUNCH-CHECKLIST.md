# Pre-launch verification checklist

## Facts to verify (no launch until done)
- [ ] SSM company registration number → `site.registrationNumber`
- [ ] Selah Capital: description and "Investment Management" wording match its actual operating and licensing status at launch
- [ ] Selah Capital website (`https://selahcapitalgroup.com`) is live and public. Selah is development-stage: keep its description free of any licensed fund manager / CMSL implication, consistent with its own site rules
- [ ] ON–AM: description and URL (`https://on-am.com`) confirmed
- [ ] 1602 Craft Beer: description (incl. "Malaysia's first licensed craft beer brewery", taken from its own site) and URL confirmed; check any alcohol-advertising rules that apply to listing it
- [ ] Ownership wording: nothing implies enterprises are wholly owned subsidiaries; G981's shareholding in each is not disclosed
- [ ] Nothing positions G981 as a fund, licensed family office, PE fund or external capital manager
- [ ] Founders approve the letter, the use of first names "Aaron & Jen", and signature decision
- [ ] Privacy policy reviewed by counsel (PDPA 2010, as amended); date filled in
- [ ] Footer disclosure reviewed by counsel
- [ ] Copyright year correct

## Privacy guardrails
- [ ] No net worth, shareholding percentages, children's names/photos, residences, asset details, intercompany financing, valuations or returns anywhere (including image metadata/EXIF)

## Assets
- [ ] All three photographs licensed or original, credited in `docs/ASSETS.md`, placeholders gone (`grep data-placeholder-image out/index.html` returns nothing)
- [ ] Social image checked in a sharing debugger (LinkedIn Post Inspector, etc.)

## Email
- [ ] Mailbox live; SPF, DKIM, DMARC pass (test at a mail-tester service); then `site.emailLive = true`

## Technical
- [ ] `netlify.toml` production context: `SITE_MODE = "site"`, `ALLOW_INDEXING = "true"` (previews stay false)
- [ ] Deploy previews still noindex
- [ ] `/robots.txt` and `/sitemap.xml` correct on production; canonical = https://g981ventures.com/
- [ ] Security headers grade A at securityheaders.com; HTTPS + HSTS working; `www` redirects
- [ ] Lighthouse (mobile and desktop) ≥95 in all four categories; LCP < 2.5s; CLS < 0.1
- [ ] Organisation structured data valid (Google Rich Results Test / schema.org validator)

## Experience
- [ ] Desktop (1440, 1920), laptop (1280), tablet (768, 1024), mobile (390, 360) reviewed
- [ ] Keyboard only: skip link, nav, mobile menu (Esc closes), all links reachable with visible focus
- [ ] Screen reader pass (VoiceOver / NVDA): headings in order, image descriptions meaningful
- [ ] Reduced motion setting: no animation
- [ ] Safari, Chrome, Firefox, Edge; iOS Safari, Android Chrome
- [ ] Final creative test: would this still feel right in 2050?
