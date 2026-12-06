# Design system

## Principles
Architectural minimalism, literary type, quiet luxury. One accent (champagne) used only for hairlines, numerals and eyebrows. No cards, icons, gradients-as-decoration, carousels or counters. Final test: would it still feel right in 2050? If not, simplify.

## Colour
| Token | Hex | Use |
|---|---|---|
| `ivory` | #F4F1E9 | Primary background |
| `forest` | #202D26 | Brand, Philosophy + Correspondence backgrounds, headings on ivory |
| `midnight` | #141B19 | Hero, holding page, footer, mobile menu |
| `champagne` | #C5B99B | Hairlines, numerals, eyebrows on dark. Never a fill, never metallic |
| `charcoal` | #252824 | Body text |
| `stone` | #777D75 | Brief's secondary text colour (decorative/large only) |
| `stone-text` | #63695F | Secondary small text on ivory (stone darkened for WCAG AA) |
| `stone-soft` | #D4D5CB | Dividers |
| `ivory-muted` | #B9B8AD | Secondary text on forest/midnight |

## Type
- **Display**: Cormorant Garamond 400/500 (+ italic), lining figures. `display-xl` (hero), `display-lg` (section heads), `display-md` (principles, letter head). Fluid with `clamp()`.
- **Body**: Inter 400, 17–18px, line-height 1.75, measure 34–46ch.
- **Labels/nav**: Inter 500, 11px, uppercase, 0.24em tracking (`.label`).

## Wordmark
`G981` set large in Cormorant, `VENTURES` beneath in tracked Inter Medium capitals. Pure type in `currentColor`: works in monochrome, forest and ivory. Component: `src/components/Wordmark.tsx` (`stacked` / `inline`). No crest, shield or symbol.

## Space & grid
12-column grid, max width 1440px, gutters 24/40/64px (mobile/tablet/desktop). Section rhythm 96 / 128 / 176px vertical padding.

## Breakpoints
sm 640 · md 768 · lg 1024 (layout switches to asymmetric grid) · xl 1280 · 2xl 1536.
Mobile layouts are composed separately: single column, numerals beside principles, enterprise details stacked, full-screen serif menu.

## Motion
Slow reveals (1.2–1.4s, `--ease-quiet`), staggered hero entrance, 30s image drift on the hero only. Everything collapses under `prefers-reduced-motion`. Content is visible without JavaScript.
