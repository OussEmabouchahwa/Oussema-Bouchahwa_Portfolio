# Content (source of truth)

Every fact on the site comes from here. The words live in `src/content/` as `{ fr, en }` pairs; French is the default page (`/`), English is `/en`, and both carry the same content. If something is missing, it stays missing and goes in the report. Never invent facts.

## Identity
- Name: Oussema Bouchahwa
- Location: Sfax, Tunisia
- Status: "Ouvert à l'alternance, au CIVP et aux postes junior" / "Open to alternance, CIVP and junior roles"
- Email: oussema.bouchahwa@ipsas.tn
- LinkedIn: https://www.linkedin.com/in/bouchahwa-oussema-0216b3264/
- GitHub: https://github.com/OussEmabouchahwa
- CV: not on the site (`public/assets/cv/` is empty; the old « Download CV » link was broken and is removed).
- Phone / WhatsApp: not shown. Missing: number and permission to show it.
- Instagram: missing URL.

## Hero
- Name as the H1.
- Role: "Développeur full-stack · agents IA et automatisation" / "Full-stack developer · AI agents and automation" (2026-12-03: the profile leads with development and AI agents; editing comes second, as asked by Oussema).
- Phrase: "Élève ingénieur à Sfax. Je code des apps web et mobiles, des agents IA et les automatisations qui les relient. Je monte aussi les vidéos." / "Engineering student in Sfax. I code web and mobile apps, AI agents and the automations that tie them together. I edit the videos too."
- Buttons: « Voir mes projets » (→ #code), « Me contacter » (→ #contact).
- Monitor: the showreel (`assets/video/showreel.mp4` + `.jpg`, 1920×1080, 01:30), a 90 s cut from the reels and the Route Insolite promo, 3-up vertical panels.

## Sections and timecodes
| Id | Track | Timecode | FR title | EN title | Bar label |
| --- | --- | --- | --- | --- | --- |
| top | V1 | 00:00:00:00 | (hero) | (hero) | Showreel |
| proof | V1 | 00:00:30:00 | Déjà en entreprise | Already on the job | Preuves / Proof |
| code | V2 | 00:01:00:00 | Ce que je code | What I code | Code |
| ai | V3 | 00:02:00:00 | Agents IA et automatisation | AI agents and automation | Agents IA / AI agents |
| video | V4 | 00:03:00:00 | Ce que je monte | What I edit | Montage / Editing |
| path | V5 | 00:04:00:00 | Parcours et outils | Path and tools | Parcours / Path |
| contact | V6 | 00:05:00:00 | Écrivez-moi. | Write to me. | Contact |

The sequence ends at 00:05:30:00.

## Proof
- **1,5 an / 1.5 years** of development inside companies, across three: Route Insolite 12 months, LeadRTech 6, Viss Tunisie 1.
- **120+** public projects on GitHub (139 public repositories on 2026-12-02; the brief asks for "120+").

## Code: featured rushes (in this order)
Facts come from each repository README.

### R01 Nizam · Flutter mobile app · github.com/OussEmabouchahwa/life-app
- One daily planner for a Tunisian student: classes, prayer, study, training, food and work, in one day view.
- Did: timetable loaded from the faculty export; prayer times calculated on the phone, offline, within one minute of the Aladhan API; an event overlapping a prayer is flagged with a one-tap fix; 34 passing tests; Android, iOS and web.
- Stack: Flutter, Dart, Riverpod, go_router. Capture: `assets/sites/site-04.jpg`.

### R02 Gmail AI Assistant · github.com/OussEmabouchahwa/Gmail-AI-Assistant
- Reads Gmail, asks Gemini which emails matter, sends a digest on Telegram in Tunisian Derja.
- Did: 3 urgency levels (newsletters and promotions ignored); 6 Telegram commands; daily digest at 7 AM Tunisia time with no server; email content treated as untrusted, plain list if Gemini fails.
- Stack: Apps Script, Gemini API, Telegram Bot API. Capture: `assets/projects/gmail-ai-assistant.jpg` (emails blurred).

### R03 Marlow & Reed · e-comerce-ten-rust.vercel.app
- Front end of a leather footwear store, live on Vercel.
- Did: catalogue with colour swatches, wishlist and sale prices; slide-over cart with quantities, subtotal and free-shipping threshold; newsletter sign-up with email validation.
- Stack: Next.js, TypeScript, Tailwind CSS, Motion. Capture: `assets/sites/site-01.jpg`.
- To confirm: whether Marlow & Reed is a personal project or for a client (the site does not say either).

### R04 Weather bot · github.com/OussEmabouchahwa/weather_bot.py
- Fetches the weather and sends forecasts on its own. Made in two weeks, shared on LinkedIn.
- Did: first version an n8n workflow on a weather API; current version a Telegram bot on Cloudflare Workers.
- Stack: n8n, Cloudflare Workers, Telegram Bot API. Capture: `assets/projects/weather-bot.jpg` (account ID hidden).

## Code: short list ("Aussi sur GitHub")
| Project | One line | Stack | Repo |
| --- | --- | --- | --- |
| LampeOnline | Lighting store for Tunisia (TND), 3D showroom, colour-temperature control, cash on delivery | TypeScript, Three.js, React Three Fiber | e-commerce-LampeOnline- |
| EduPulse | Learning platform: admin, teacher and student spaces, courses, real-time messaging | Symfony 7, Tailwind CSS, Mercure | eduplus |
| Masrouf | Expense tracker: transactions, budgets per category, reports, savings rate across accounts | React, Express, PostgreSQL, Prisma | Expense-Tracker-Web-Application |
| Antigravity Kit Builder | AI-agent skill that turns a brief into a verified kit for an AI coding IDE | Python, Playwright, Mermaid | Antigravity-Kit-Builder |

## Editing
- Tools note: Premiere Pro · After Effects · Photoshop.
- Reels (9:16, play muted on hover or tap): 01 Podcast reel 00:53, 02 Podcast reel 01:26, 03 Décoration Djerba · plafond 00:14, 04 Décoration Djerba · rideaux 00:17, 05 Route Insolite reel 01:18, 06 Route Insolite reel 00:14. Décoration Djerba also trades as Yara Rideaux.
- Route Insolite campaign: promo video (478×850, vertical) + 2 photos cropped from the agency posters. Text: shooting, cutting the promo, photos and posters. Locations: not given.
- Posters: 8 designs (4:5) in the 3D ring: DJ Siiva event, DJ Siiva birthday, Eid Mubarak (Club Ambassadeurs VESOS TN | IPSAS), deer artwork, 3 Route Insolite posters, 1 Route Insolite chapter poster. Designs, not portraits.

## AI and automation
### WhatsApp assistant for a doctor's office (demo)
- Always called « Démo » / "Demo"; never claim it runs for a real clinic.
- Text: patients book, move or cancel in Derja, French or Arabic, by text or voice; the doctor gets a morning briefing and gives orders in plain words; agenda, reminders and alerts run in the demo code; chat replies are scripted; not connected to a real WhatsApp number or agenda yet.
- Facts: **3** languages · **4** flows (booking, reminders, doctor's orders, emergencies) · **190** emergencies go to the SAMU and the doctor is alerted, no medical advice.
- Link: https://oussemabouchahwa.github.io/bo-studio/ (the demo itself is private). Capture: `assets/projects/clinic-assistant.jpg`.
- Known gap (from the demo report): blocking a slot that has appointments says other times are proposed, but nothing is sent.
### Travel agency assistant (demo)
- Always called « Démo » / "Demo". Source: BO Studio `docs/CONTENT.md` and page (project description and the demo's code, read 2026-11-30).
- Text: asks travellers about their trip (travellers, month, budget, wishes); proposes a tour from the agency's catalogue with a day-by-day plan and a first estimate; books a call with an advisor; the team gets a card per enquiry and a morning summary; follow-ups go out on their own. Web demo with an example agency, not connected to WhatsApp or Instagram; the replies in the capture were written for the demonstration. Runs on Claude.
- Facts: **4** stages per enquiry (new, qualified, tour sent, call booked, from the demo's board) · **3** interest levels (hot, warm, cold) · **0** bookings or payments confirmed by the agent (it hands over to the advisor, never invents a discount or gives visa rules).
- Link: BO Studio page (the demo is a private artifact). Capture: `assets/projects/travel-assistant.jpg` (copied from BO Studio; the agency name is cropped away, every traveller and price is an example).

- "My other automations" links back to Gmail AI Assistant and Weather bot.

## Path
| Track | Company | Role (EN) | Months | Points (EN) |
| --- | --- | --- | --- | --- |
| V1 | Route Insolite, Sfax | Full-stack developer & visual creator | 12 | Complete multi-destination reservation management system (React, SQL). Client photography and promotional travel videos. Visual direction for digital campaigns. |
| V2 | LeadRTech, Sfax | Software engineering intern | 6 | Full-stack web applications. SQL query optimisation on PostgreSQL. Team development workflow. |
| V3 | Viss Tunisie, Sfax | Mobile & software intern | 1 | Flutter mobile application. Client UIs in an agile team. REST API integration. |

Durations only, no dates. Clip width = months / 12.

Tools: Frontend (JavaScript, TypeScript, React, Angular, Tailwind CSS, HTML, CSS) · Backend (Node.js, Express, Python, Symfony, Spring Boot, REST APIs) · Data (PostgreSQL, MySQL, MongoDB, SQLite, MariaDB, SQL Server) · Mobile (Flutter, Ionic) · AI & automation (n8n, AI-assisted development, Prompt engineering, Postman) · Quality (Playwright, automated API tests, OWASP Top 10, WCAG, Git, GitHub Actions) · Film & design (Premiere Pro, After Effects, Photoshop, Photography).

About: software engineering student at IPSAS, Sfax; writes code for real companies (booking systems, internal tools, mobile apps, automations); edits video and designs visuals; going deep on AI agents and automation; looking for a team. Portrait: `assets/about/portrait.jpg`.
- Education: Engineering cycle, Computer Science · IPSAS, Sfax · 2nd year. Bachelor's in Computer Science (MDW) · ISET Jerba · 2025.
- Languages: Arabic (native), English (B2), French (B1).
- Certificates (DataCamp, PDFs in `assets/certs/`): AI Engineer for Developers Associate (2026-06), SQL Associate (2026-04), Introduction to Git (2026-06), Introduction to DAX in Power BI (2026-02), AI-Assisted Coding for Developers (2026-02), Intermediate SQL (2026-02), Intermediate Java (2026-01), Introduction to OOP in Java (2026-01), Introduction to Java (2026-01), Introduction to SQL (2025-11).

## Contact
- Lead: « Alternance, CIVP, poste junior ou un projet à monter : un e-mail suffit. »
- Email with a Copy button; LinkedIn; GitHub. « Me contacter » is always visible in the bottom bar.

## Footer
"© 2026 Oussema Bouchahwa · Sfax, Tunisie · montage final v2.0 · 25 i/s" / "… final cut v2.0 · 25 fps"

## Media slots in use
| Slot | Path in `public/` |
| --- | --- |
| Showreel | assets/video/showreel.mp4 + .jpg |
| Rushes | assets/sites/site-04.jpg, assets/projects/gmail-ai-assistant.jpg, assets/sites/site-01.jpg, assets/projects/weather-bot.jpg |
| AI demos | assets/projects/clinic-assistant.jpg, assets/projects/travel-assistant.jpg |
| Reels | assets/reels/reel-01..06.mp4 + .jpg |
| Promo | assets/video/route-insolite-promo.mp4 + .jpg |
| Photos | assets/photos/photo-01.jpg, photo-02.jpg |
| Posters | assets/posters/poster-01..08.jpg |
| Portrait | assets/about/portrait.jpg |

No longer shown (files kept): poster-hero.jpg, hero-app.jpg, lampe-online.jpg, antigravity-kit-builder.jpg, site-02.jpg, site-03.jpg.
