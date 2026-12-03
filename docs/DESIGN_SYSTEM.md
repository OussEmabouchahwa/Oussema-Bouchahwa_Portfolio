# Design system

`docs/design-reference.html` shows the first version (3D hero stack, serif accent). The v2 redesign below replaces it; where they differ, this file wins.

## Direction
The portfolio is an editing timeline. The page is one sequence: each section is a clip with a track (V1–V6) and a start timecode. A fixed sequence bar at the bottom is the playhead and the navigation: it follows the scroll, and dragging along it scrubs the page. The hero is a program monitor playing the showreel. Dark by design (single theme): video and posters read best on a dark ground.

Signature elements (use them, do not add new gimmicks):
1. **Timecodes** `HH:MM:SS:FF`, mono, tabular numerals: in every section header, in the bar, in the monitor.
2. **Sequence bar** (fixed, bottom): page timecode, one clip per section sized by its real height, amber playhead, « Me contacter » always visible.
3. **Program monitor** (hero): showreel at ≥ 40% of a 1440×900 screen, transport with play, timecode, seek bar and sound.
4. **Tracks**: experience clips with width = months / 12; tools as clips on one lane per group. No percentage bars.
5. **Crop marks** on empty media slots only.

## Color tokens (60 / 30 / 10)
| Token | Hex | Role | Share |
| --- | --- | --- | --- |
| `--bg` | #0E1013 | page ground (graphite) | 60 |
| `--panel` | #14171B | panels: monitor, tracks | 60 |
| `--raised` | #1A1E23 | empty media slots | 60 |
| `--clip` | #22272D | clip fill on tracks and the bar | 60 |
| `--line` | #252A30 | dividers only | 30 |
| `--line-2` | #626A74 | control borders, clip borders | 30 |
| `--fg` | #ECEAE5 | text | 30 |
| `--fg-2` | #A9AEB5 | secondary text | 30 |
| `--fg-3` | #8A9098 | captions, file paths, notes | 30 |
| `--tape` | #F2B33D | the only accent: primary button, playhead, timecodes, record dot, first experience clip, demo badge | 10 |
| `--tape-hover` | #FFC55A | primary button hover | – |
| `--tape-ink` | #16110A | text on tape | – |
| `--scrim` | #0E1013 at 85% | chips over video | – |
| `--shadow` | #000 at 73% | poster ring only | – |

Steel and sage are gone: there is one accent.

Contrast, measured on `--bg` / `--panel`: fg 15.9 / 15.0, fg-2 8.5 / 8.1, fg-3 5.9 / 5.6, tape 10.2 / 9.7, tape-ink on tape 10.1, line-2 (control borders) 3.48 / 3.28. `--line` never borders a control.

## Typography
- Two families only: **Geist** 400/500 and **Geist Mono** 400/500 (`next/font/google`). No serif.
- Big contrast: hero name `--display` = `clamp(3.4rem, 9.6vw, 10rem)` (one line at 1440); proof numbers up to 11rem; h2 `--h2` = `clamp(2.5rem, 6.4vw, 5.5rem)`; body 16px; mono labels 11–13px.
- Headings 500, tracking −0.03 to −0.06em, `text-wrap: balance`. Body max ~36em.
- No small uppercase labels above titles. Track and timecode sit on the title's baseline, to its right (below it on phones).

## Space, shape, layout
- Container max 1360px; gutter `max(16px, safe-area)`, 40px from 720px.
- Section padding `clamp(72px, 10vw, 136px)`, sections separated by a 1px `--line` top border.
- `body` has bottom padding = bar height (64px phone, 56px from 720px).
- Radius: 4px tags and clips, 6px buttons, 8px slots, 12px panels.
- Shadow only under the poster ring.

## One dominant element per screen
| Section | Dominant | Layout |
| --- | --- | --- |
| Hero | name + monitor | name full width, monitor 1fr + 280px side column |
| Proof | « 1,5 an » / « 120+ » | two giant numbers, 12:6:1 lane |
| Code | the captures | rushes alternate 7/5 and 5/7, then a list |
| AI agents | the demo captures | two demos (clinic, travel agency), each a full-width capture then text and facts; then the automations list |
| Editing | the film strip, then the reels | pinned 3D film strip scrubbed by scroll, 6-up filmstrip (sideways scroll on phones), campaign row, poster ring |
| Path | the tracks | experience lanes, tool lanes, portrait + bio |
| Contact | the email | email large, copy button, link rows |

## Components
- **Nav** (not sticky): brand with amber dot, section links ≥1024px, FR/EN switch (`hreflang`, `aria-current`).
- **Timeline** (client): see signature elements. Pointer drag scrubs; a keyboard press on a clip follows the link.
- **HeroMonitor** (client): muted, `preload="none"`, starts when visible unless reduced motion or Save-Data.
- **SectionHeader**: h2 + track box + timecode (+ optional note).
- **Rush**: capture, `R0N` + kind, title, text, « Ce que j'ai fait » list, stack in mono, one outline button.
- **Reel** (client): 9:16, plays muted on hover with a fine pointer, on tap otherwise; one at a time; real `button` with `aria-pressed`.
- **Button**: primary = tape fill; secondary = 1px `--line-2` border. 44px min height, verb-first labels.
- **FilmScrub** (client): Blender-rendered film strip (16 work frames) at full bleed on `--bg`, pinned while the scroll advances it frame by frame; timecode and frame counter in tape, caption below.
- **MediaSlot / VideoSlot**: aspect ratio box; empty = dashed border, crop marks, « Drop … » hint, path.

## 3D and motion
- Pre-rendered 3D only (no WebGL): the film strip in Editing, made in Blender with the page tokens (ground `--bg`, rim light `--tape`).
- Poster ring: n = 8, radius `w/2 / tan(π/n) + 0.35w`, auto-turn 0.08°/frame when visible and not hovered, arrows step 45°, counter « 01 / 08 ».
- Motion budget: the showreel, the scroll-driven film strip, hover reels, the ring. No entrance animations, never animate from opacity 0.
- `prefers-reduced-motion: reduce`: no autoplay, no hover play, no ring auto-turn, no film-strip pinning (still frame), no smooth scroll.

## Bans
Decorative gradients, glass, blur, glow, neon, purple or indigo, emoji, icon-in-circle tiles, 3-card icon grids, progress rings and % bars, small uppercase kickers above titles, everything centered, light gray on gray, identical sections, entrance animations on every block, stock photos, lorem ipsum, a second accent.
