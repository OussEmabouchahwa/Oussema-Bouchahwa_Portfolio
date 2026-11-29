# Content (source of truth)

Every word on the site comes from here. If something is missing, leave a visible placeholder (dashed underline, class `todo`) and list it in your report. Never invent facts.

## Identity
- Name: Oussema Bouchahwa
- Monogram: "ob" (Instrument Serif italic)
- Location: Sfax, Tunisia
- Availability chip: "Open to alternance, CIVP and junior roles"
- Email: oussema.bouchahwa@ipsas.tn
- LinkedIn: https://www.linkedin.com/in/bouchahwa-oussema-0216b3264/
- GitHub: https://github.com/OussEmabouchahwa
- CV: `public/assets/cv/Oussema-Bouchahwa-CV.pdf`
- Phone: not shown on the public site.

## Hero
- Kicker: "● Open to alternance, CIVP and junior roles" · "Sfax, Tunisia"
- H1: "I build software & cut *films.*" (only "films." in serif italic, tape color)
- Lede: "Full-stack developer and software engineering student. I ship web and mobile apps, connect APIs and automate workflows with AI. Then I pick up a camera and edit the story."
- Buttons: "See selected work" (→ #work), "Watch the showreel" (→ #media)
- 3D stack: poster slot, showreel slot, app screenshot slot, code card: `const me = { stack: "MERN", craft: ["code", "film"] }`

## Stats
| Value | Label |
| --- | --- |
| 1.5 yrs | In-company development |
| 3 | Companies worked with |
| 124 | Public GitHub repositories (update from GitHub when it changes) |
| 2 | Crafts: code and film |

## Sections and timecodes
| Id | Timecode | Track | Title (italic word) | Right note |
| --- | --- | --- | --- | --- |
| work | 00:01:00:00 | V1 | Things I *built* | 5 projects · more on GitHub ↗ |
| media | 00:02:00:00 | V2 | Video, posters *& stills* | Premiere Pro · After Effects · Photoshop |
| experience | 00:03:00:00 | V3 | Time on the *job* | ~1.5 years across 3 companies |
| stack | 00:04:00:00 | – | Tools I *reach for* | Grouped by where they sit |
| about | 00:05:00:00 | – | Behind the *camera* | Sfax, Tunisia |
| contact | 00:06:00:00 | – | Let's make something that *ships.* | – |

## Projects (order: automation first)
### P/01 WhatsApp clinic assistant (demo, feature)
- Meta: AI agent · Demo · Derja · French · Arabic
- Text: "A demo of a WhatsApp assistant for a doctor's office. Patients book, move or cancel appointments in Derja, French or Arabic, by text or voice. The doctor gets a morning briefing and gives orders in plain words. The agenda, reminders and alerts run in the demo code; the chat replies are scripted, and it is not connected to a real WhatsApp number or agenda yet."
- Wording rule: always say "demo"; never claim it runs for a real clinic.
- Facts: **3** languages · **4** flows (booking, reminders, doctor's orders, emergencies) · **190** emergencies go to the SAMU and the doctor is alerted, no medical advice
- Tags: AI agents, Conversation design, Scheduling, Safety rules
- Link: https://oussemabouchahwa.github.io/bo-studio/ ("See BO Studio ↗"). The demo artifact itself is private.
- Screen bar: "Cabinet Dr Demo / agenda" · "demo · sample patients"
- Known gap (from the demo report): blocking a slot that has appointments says other times are proposed, but nothing is sent.

### P/02 Gmail AI Assistant
- Meta: Automation · Google Apps Script · Gemini · Telegram
- Text: "A serverless AI agent that reads Gmail, uses Gemini to pick out the emails that matter and sends a digest on Telegram in Tunisian Derja. Email content is treated as untrusted data, and it falls back to a plain list if Gemini fails."
- Facts (from the repo README): **3** urgency levels · **6** Telegram commands · **7 AM** daily digest, Tunisia time
- Tags: Apps Script, Gemini API, Telegram Bot API, Prompt-injection defence
- Link: https://github.com/OussEmabouchahwa/Gmail-AI-Assistant ("Read the code ↗")
- Screen bar: "Gmail-AI-Assistant / Code.gs" · "polling Telegram every minute"

### P/03 Automated weather bot
- Meta: Automation
- Text: "An n8n workflow connected to a weather API that fetches and sends forecasts on its own. Built in two weeks and shared on LinkedIn."
- Tags: n8n, Cloudflare Workers, Telegram Bot API, Automation
- Link: https://github.com/OussEmabouchahwa/weather_bot.py ("Read the code ↗"). Runs as a Telegram bot on Cloudflare Workers (screenshot `projects/weather-bot.jpg`); the n8n workflow is the first version.

### P/04 LampeOnline
- Meta: E-commerce · 3D
- Text: "A lighting e-commerce store for Tunisia (prices in TND) with an interactive 3D showroom, a product viewer with live colour-temperature control, wishlist, slide-over cart and a checkout with cash on delivery."
- Tags: TypeScript, Three.js, React Three Fiber, E-commerce
- Link: https://github.com/OussEmabouchahwa/e-commerce-LampeOnline-

### P/05 Antigravity Kit Builder
- Meta: Developer tooling · Python · Playwright · Mermaid
- Text: "A reusable AI-agent skill that turns a project brief into a complete, verified kit for an AI coding IDE: master prompt, README, design system, architecture with decision records, security model, rules and workflows."
- Tags: Python, Playwright, System design, Security, Design systems
- Link: https://github.com/OussEmabouchahwa/Antigravity-Kit-Builder. Screenshot: the GitHub README page (dark theme).

### More sites
Name · domain, screenshot `sites/site-0N.jpg` (taken from each repository README):
1. Marlow & Reed · e-comerce-ten-rust.vercel.app
2. EduPulse · github.com/OussEmabouchahwa/eduplus
3. Masrouf (expense tracker) · github.com/OussEmabouchahwa/Expense-Tracker-Web-Application
4. Nizam (Flutter daily planner for students: timetable, prayer times computed offline, study, grades, training, food) · github.com/OussEmabouchahwa/life-app

Removed from the page on 2026-11-22: Student Management System (no repository or screenshot) and "LMS & Expense Tracker specs" (replaced by the real repositories above).

## Media
- Showreel (90 s cut from the reels and the Route Insolite promo, 3-up vertical panels, title and end cards): label "SHOWREEL 2026 · 01:30", side title "Ninety seconds of the edits I'm proudest of.", text "Travel promos, social reels and motion pieces. I handle the whole chain: shooting, cutting, color and motion graphics.", roles Edit/Premiere Pro, Motion/After Effects, Stills/Photoshop.
- Reels: 6 vertical (9:16). 01-02 podcast edits, 03-04 for Décoration Djerba (ceilings, curtains; also trades as Yara Rideaux), 05-06 Route Insolite.
- Route Insolite travel campaign: promo video (vertical, shown contained) + 2 photos cropped from the agency posters (locations TODO).
- Poster wall: 8 posters (4:5), 3D ring: DJ Siiva event, DJ Siiva birthday, Eid Mubarak (Club Ambassadeurs VESOS TN | IPSAS), deer artwork, 3 Route Insolite posters, 1 Route Insolite chapter poster. Posters are designs made by Oussema, not portraits.

## Experience (durations only, no dates)
| Track | Company | Role | Duration | Points |
| --- | --- | --- | --- | --- |
| V1 | Route Insolite, travel agency | Full-stack developer & visual creator | 12 months | Built a complete multi-destination reservation management system (React, SQL). Shot client photography and edited promotional travel videos. Directed visual assets for digital campaigns. |
| V2 | LeadRTech, Sfax | Software engineering intern | 6 months | Developed full-stack web applications. Optimised SQL queries on PostgreSQL. Worked inside the team's development workflow. |
| V3 | Viss Tunisie, Sfax | Mobile & software intern | 1 month | Built a mobile application with Flutter. Implemented client UIs in an agile team. Integrated REST APIs. |

Track scale: 0 to 12 months. Clip width = months / 12. Note under tracks: "Clip length = time spent in each role."

## Stack
| Group | Sub | Items |
| --- | --- | --- |
| Frontend | web interfaces | JavaScript, TypeScript, React, Angular, Tailwind CSS, HTML, CSS |
| Backend | APIs and services | Node.js, Express, Python, Symfony (PHP), Spring Boot (Java), REST APIs |
| Data | databases | PostgreSQL, MySQL, MongoDB, SQLite, MariaDB, SQL Server |
| Mobile | apps | Flutter, Ionic |
| Automation & AI | workflows and agents | n8n, AI-assisted development, Prompt engineering, Postman |
| Quality | tests and security | Playwright, Automated API tests, OWASP Top 10, WCAG, Git, GitHub Actions |
| Film & design | the other craft | Premiere Pro, After Effects, Photoshop, Photography |

## About
- P1: "I'm **Oussema**, a software engineering student at IPSAS in Sfax. I write code that has to work in real companies: booking systems, internal tools, mobile apps and the automations that tie them together."
- P2: "I also edit video and design visuals, so I care about how a product looks and feels as much as how it runs. Right now I'm going deep on **AI agents and automation**, and I'm looking for a team where I can build tools people use every day."
- Education: Engineering cycle, Computer Science · IPSAS, Sfax · 2nd year. Bachelor's in Computer Science (MDW) · ISET Jerba · 2025.
- Languages: Arabic (Native), English (B2), French (B1).
- Certificates (DataCamp, PDFs in `assets/certs/`): AI Engineer for Developers Associate (Jun 2026), SQL Associate (Apr 2026), Introduction to Git (Jun 2026), Introduction to DAX in Power BI, AI-Assisted Coding for Developers, Intermediate SQL (Feb 2026), Intermediate Java, Introduction to Object-Oriented Programming in Java, Introduction to Java (Jan 2026), Introduction to SQL (Nov 2025).

## Footer
"© 2026 Oussema Bouchahwa · Sfax, Tunisia" · "Final cut v1.0 · 25 fps"

## Media slots (file names)
| Slot | Path in `public/` | Size |
| --- | --- | --- |
| Hero poster | assets/posters/poster-hero.jpg | 1080×1350 |
| Showreel | assets/video/showreel.mp4 + showreel.jpg | 1920×1080 |
| Hero app shot | assets/projects/hero-app.jpg | 1600×1000 |
| Feature | assets/projects/antigravity-kit-builder.jpg | 1600×1000 |
| Cards | assets/projects/weather-bot.jpg, lampe-online.jpg, antigravity-kit-builder.jpg | 1600×1000 |
| Sites | assets/sites/site-01..04.jpg | 1600×1000 |
| Reels | assets/reels/reel-01..04.mp4 + .jpg | 1080×1920 |
| Promo | assets/video/route-insolite-promo.mp4 + .jpg | 16:9 |
| Photos | assets/photos/photo-01.jpg, photo-02.jpg | 1080×1350 |
| Posters | assets/posters/poster-01..08.jpg | 1080×1350 |
| Portrait | assets/about/portrait.jpg | 1080×1350 |
| CV | assets/cv/Oussema-Bouchahwa-CV.pdf | – |
