# Testing

## Unit (Vitest) · `src/**/*.test.ts`
1. `secondsToTimecode(0)` → `00:00:00:00`; `(61.04)` → `00:01:01:01`; `(3599.96)` → `00:59:59:24`; negative input clamps to 0. Computed from total frames.
2. `ringRadius(200, 8)` equals `100 / tan(π/8) + 70` (rounded).
3. Content: the four rushes in brief order (Nizam, Gmail AI Assistant, Marlow & Reed, Weather bot), each with "did" points, stack and link; unique project ids; every media path unique and under `assets/`; jobs 12, 6, 1 months; both AI demos (clinic, travel agency) always say demo; certificates unique under `assets/certs/`.
4. Sections in page order (top, proof, code, ai, video, path, contact) with unique ids and increasing timecodes.
5. Every `{ fr, en }` string is filled in both languages; banned words absent in both.

## End-to-end (Playwright) · `tests/e2e/` · 1440, 768, 390
| Spec | Checks |
| --- | --- |
| `sections.spec.ts` | `/` is `lang="fr"`, `/en` is `lang="en"`; hero h1 and the six section h2; every timeline clip links to its section; both languages show the same projects |
| `nav.spec.ts` | FR/EN switch with `hreflang` and `aria-current`; « Me contacter » in view at any scroll; scrolling to the end moves the timecode to 00:05 and the active clip to contact; dragging on the bar scrubs to the right section |
| `video.spec.ts` | Monitor has play, sound and seek; every video `preload="none"` and muted; a tapped reel plays and stops the other one; hover plays a reel with a fine pointer |
| `responsive.spec.ts` | Both pages: `scrollWidth <= innerWidth`; screenshots in `tests/screenshots/` |
| `media.spec.ts` | Missing file → placeholder with hint and path |
| `ring.spec.ts` | Next/previous change the counter; no auto-turn with reduced motion |
| `copy.spec.ts` | « Copier l'e-mail » shows « Copié » and the clipboard holds the email |
| `a11y.spec.ts` | Both pages: zero serious or critical axe violations; Tab reaches elements with a visible focus ring |
| `console.spec.ts` | No console errors on load |

Wait for `load`, not `networkidle`: the showreel streams while it plays.

## Visual review
Use the screenshots from `responsive.spec.ts`, or `node scripts/screenshots.mjs tests/screenshots fr,en` against `next start -p 3100` (fold and full page for both languages). Compare with `docs/design-reference.html` at the same widths. Look for clipped text, overlap, wrong font, a second accent color, banned styles.

## Lighthouse
Run on the Vercel preview (mobile). Record the four scores in the PR description.
