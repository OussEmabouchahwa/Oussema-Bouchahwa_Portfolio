# Architecture

## Goals
Fast static page, real content, media that can be added without touching code, every interaction usable by keyboard and with reduced motion.

## Stack and why
| Choice | Why | Rejected |
| --- | --- | --- |
| Next.js App Router, static rendering | React and TypeScript on the CV, first-class on Vercel, server components keep JS small | Astro (fine, but React shows the CV skills), CRA/Vite SPA (no SSR/SEO) |
| CSS Modules + tokens in `globals.css` | Full control of the design, zero runtime | Tailwind, UI kits (generic look) |
| Content as typed TS files | Type-checked, no CMS to run | CMS, MDX for everything |
| CSS 3D transforms | Light, no WebGL needed for cards | three.js (heavy for this) |
| Vitest + Playwright + axe | Unit, e2e, accessibility in one flow | – |

## Folder structure
```
src/
  app/
    (fr)/layout.tsx page.tsx opengraph-image.tsx      French at "/" (html lang="fr")
    (en)/en/layout.tsx page.tsx opengraph-image.tsx   English at "/en" (html lang="en")
    globals.css       tokens, reset, base type, .btn
    robots.ts  sitemap.ts (both locales, hreflang alternates)
  components/
    Document/         <html> shell shared by both root layouts (fonts, JSON-LD)
    Portfolio/        composes the page for one locale, in brief order
    Nav/  Timeline/ (client)
    Hero/  HeroMonitor/ (client)  SectionHeader/
    Proof/  CodeSection/  VideoSection/  FilmScrub/ (client)  Reel/ (client)  PosterRing/ (client)
    AiSection/  PathSection/  Contact/ + CopyEmail/ (client)  Footer/
    MediaSlot/  VideoSlot/
  content/
    i18n.ts           Locale, L = { fr, en }, t(), tx(), formatMonth(), homePath
    types.ts  ui.ts (interface words)  profile.ts  projects.ts  media.ts
    experience.ts  stack.ts  sections.ts
  lib/
    timecode.ts       secondsToTimecode(sec, fps=25), from Math.round(sec * fps) total frames
    sequence.ts       timecodeToSeconds(), sequence end (00:05:30:00)
    ring.ts           ringRadius(width, n, extra=0.35)
    assets.ts         assetExists(path) via fs at build time (server only)
    metadata.ts       per-locale Metadata and JSON-LD Person
    fonts.ts  og.tsx  site.ts
scripts/screenshots.mjs  captures fr/en at 1440, 768, 390 from a running `next start -p 3100`
public/assets/        posters video reels photos projects sites about certs 3d
blender/              film_strip.py (scene), make_textures.py, encode_web.py; render/ is local only
tests/e2e/            *.spec.ts
```

## Languages
- Multiple root layouts through route groups, so each page has the right `lang` with static rendering and no middleware.
- Every visible string is a `{ fr, en }` pair (`L`). Components take a `locale` prop and call `t()`. Proper nouns (tool names, company names) stay plain strings.
- A unit test walks all content and fails if either language is empty.

## Data model (src/content/types.ts)
```ts
type L = { fr: string; en: string };
type Media = { kind: 'image' | 'video'; file: string; poster?: string; hint: string; ratio: `${number}/${number}`; label?: string; alt?: L; fit?: 'cover' | 'contain' };
type Rush = { id: string; title: string; kind: L; text: L; did: L[]; stack: string[]; link: { label: L; href: string }; media: Media };
type ShortProject = { id: string; title: string; text: L; stack: string[]; link: { label: L; href: string } };
type AiDemo = { id: string; title: L; badge: L; text: L; facts: { value: string; label: L }[]; stack: string[]; link: …; media: Media };
type Job = { track: 'V1' | 'V2' | 'V3'; company: string; place: string; role: L; months: number; points: L[] };
type Section = { id: string; timecode: string; track: string; title: L; short: L };
```

## Rendering
- Server components except six small clients: Timeline, HeroMonitor, FilmScrub, Reel, PosterRing, CopyEmail. No libraries.
- `MediaSlot` / `VideoSlot` / Hero / VideoSection call `assetExists()` at build time: file present → image, video or client player; missing → placeholder. No runtime 404s.
- Images: `next/image` with explicit sizes, lazy.

## Client behaviour
- Timeline: one passive scroll listener with `requestAnimationFrame`, a `ResizeObserver` on `body` to re-measure sections. The read line runs from the top to the bottom of the viewport as the page scrolls, so section N starts exactly when the playhead enters clip N. Clip `flex-grow` = section height (with a minimum width); pointer drag with capture maps x back to a scroll position; links are `draggable={false}` so the browser does not start a link drag.
- HeroMonitor: IntersectionObserver plays when visible, pauses when not; timecode from `video.currentTime` on rAF while playing.
- Reel: hover play only for `(hover: hover) and (pointer: fine)` without reduced motion; a window event keeps one reel playing.
- Ring: `requestAnimationFrame`, paused when off screen or hovered.
- FilmScrub: a 72-frame WebP sequence rendered in Blender (`blender/film_strip.py`, encoded by `blender/encode_web.py` into `public/assets/3d/film/{wide,tall}/`). A tall container pins a stage; scroll progress through it picks the frame drawn on a canvas. Frames load once the section is a screen away (wide 1280×720 from 720px, a 4:5 crop at 640×800 on phones). Reduced motion: no pinning, nothing loads, the still frame stays.

## SEO
Per locale: title, description (the hero phrase), canonical, `hreflang` alternates (fr, en, x-default), Open Graph image (generated per locale), JSON-LD `Person` with name, localized jobTitle, address Sfax TN, sameAs LinkedIn and GitHub. `robots.txt` and `sitemap.xml` list both pages.

## Security (static site)
- No forms, no secrets, no API routes.
- Headers in `next.config.ts`: Content-Security-Policy (self, Google fonts not needed after next/font), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` denying camera, microphone, geolocation, `frame-ancestors 'none'`.
- External links `target="_blank" rel="noopener noreferrer"`.
- Email shown as text plus copy button (no mailto dependency).

## Performance budget
- First-load JS for `/` under 100 KB gzip. Currently 115 kB: the shared Next/React baseline alone is 103 kB, so the page adds ~12 kB.
- LCP under 2.5 s on mobile (the hero name is the LCP; the showreel poster is a small JPG and the video starts loading only after hydration).
- Videos: never preload; each file under 15 MB; posters as JPG/WebP under 250 KB.
- Lighthouse mobile ≥ 95 in all four categories.
