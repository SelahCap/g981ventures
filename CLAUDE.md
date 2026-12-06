# CLAUDE.md — working on the G981 Ventures website

Read before changing anything. Brand restraint and privacy matter more than any feature.

## What this is
Single-page editorial site for G981 Ventures Sdn. Bhd., a privately held Malaysian family holding company founded by a husband and wife. The site signs them only as "A&J"; do not publish their full names. Motto: **Built for generations.** It must feel like an institution with a 100-year horizon: quiet, literary, never promotional.

## Content rules (non-negotiable)
- Never invent history, achievements, metrics, licensing status or portfolio companies.
- Never disclose net worth, shareholding percentages, children, residences, asset details, intercompany financing, valuations or returns.
- Never position G981 as a fund, licensed family office, PE fund or external capital manager. It does not solicit capital.
- Never imply enterprises are wholly owned subsidiaries. G981's shareholders are the founders; each enterprise's shareholders may differ.
- Selah Capital is development-stage: no licensed fund manager / CMSL implication.
- Unknown facts are explicit placeholders in `src/content/site.ts`, listed in `docs/PRE-LAUNCH-CHECKLIST.md`.

## Brand rules
- Tokens in `src/app/globals.css` (`@theme`). Champagne only for hairlines, numerals, labels — never a fill, never metallic.
- Cormorant Garamond (display, lining figures) + Inter (body; labels uppercase, tracked).
- Never: rounded cards, icons, colourful gradients, carousels, counters, custom cursors, parallax, scroll hijacking, loading screens, forms, newsletter, tracking.
- Motion: slow opacity + ≤14px translate; respect `prefers-reduced-motion`; content visible without JS.
- When choosing between adding and removing, remove. Final test: would it still feel right in 2050?

## Conventions
- All copy in `src/content/site.ts`; components contain no copy.
- Server Components by default; `"use client"` only for `Header` and `RevealObserver`.
- Static export (`output: "export"`); security headers live in `netlify.toml`. Hosting is Netlify's free plan: keep it zero-cost (no functions, forms, paid add-ons) until the group earns dividend revenue.
- No new dependencies without a clear reason.
- `NEXT_PUBLIC_ALLOW_INDEXING=true` only on production at launch.

## Workflow
Design system → sections → desktop/mobile review → SEO/headers → docs → checklist. Never switch production to `SITE_MODE=site` + indexing before the checklist's "Facts to verify" are done.
