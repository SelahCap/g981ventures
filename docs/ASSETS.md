# Asset inventory

Only properly licensed or original imagery. No handshakes, boardrooms, trading screens, cars, watches or jets. Treatment: cinematic, editorial, desaturated (the site applies a light 35% greyscale).

| Key (`src/content/site.ts`) | Where | Subject | Crop / size | Status |
|---|---|---|---|---|
| `images.hero` | Hero, full-bleed behind text | Morning mist over a Bornean rainforest ridge, or a stone courtyard at dawn. Dark enough for ivory text | 16:9 and 9:16 art-direct, ≥2560px wide, AVIF + WebP, <300KB | **Placeholder** |
| `images.story` | Our Story, right column | Architectural courtyard, natural stone and timber, soft sunlight | 4:5 portrait, ≥1600px tall | **Placeholder** |
| `images.legacy` | Legacy, full width | Mature tree (e.g. rain tree) with young saplings, or a quiet landscape | 21:9, ≥2560px wide | **Placeholder** |

## Brand assets (done)
| Asset | File | Notes |
|---|---|---|
| Wordmark | `src/components/Wordmark.tsx` | Typographic, currentColor. Export SVG/PDF versions from it for print if needed |
| Favicon | `src/app/icon.svg` | G981 on forest |
| Social image | `src/app/opengraph-image.tsx` | 1200×630 PNG rendered at build |
| Fonts | `next/font/google` (Cormorant Garamond, Inter); `src/assets/fonts/` | Both SIL OFL 1.1, self-hosted |

## Optional
- Founders' handwritten signatures (SVG), subject to privacy decision.
- Enterprise wordmarks as SVG (currently typeset in Cormorant). Confirm each enterprise's brand guidelines before use.

## Adding photography
1. Export AVIF (and WebP fallback if wanted) to `public/images/`.
2. Set `src: "/images/hero.avif"`, check `alt`, add `credit` with licence source.
3. Record licence/photographer here.
