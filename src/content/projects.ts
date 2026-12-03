import type { AiDemo, Rush, ShortProject } from "./types";

const GITHUB = "https://github.com/OussEmabouchahwa";

const readCode = { fr: "Voir le code ↗", en: "Read the code ↗" };

/** Featured code projects, in page order. */
export const rushes: Rush[] = [
  {
    id: "nizam",
    title: "Nizam",
    kind: { fr: "Appli mobile · Flutter", en: "Mobile app · Flutter" },
    text: {
      fr: "Un planning quotidien pour la vraie vie d'un étudiant tunisien : cours, prière, révisions, sport, repas et travail, réunis dans une seule vue du jour.",
      en: "One daily planner for a Tunisian student's real life: classes, prayer, study, training, food and work, brought together in one day view.",
    },
    did: [
      { fr: "Emploi du temps chargé depuis l'export de la fac", en: "Loads the real timetable from the faculty export" },
      { fr: "Horaires de prière calculés sur le téléphone, sans connexion, à une minute près de l'API Aladhan", en: "Prayer times calculated on the phone, offline, within one minute of the Aladhan API" },
      { fr: "Un événement qui chevauche une prière est signalé, avec une correction en un geste", en: "An event that overlaps a prayer is flagged, with a one-tap fix" },
      { fr: "34 tests qui passent ; Android, iOS et web", en: "34 passing tests; Android, iOS and web" },
    ],
    stack: ["Flutter", "Dart", "Riverpod", "go_router"],
    link: { label: readCode, href: `${GITHUB}/life-app` },
    media: {
      kind: "image",
      file: "assets/sites/site-04.jpg",
      hint: "Drop site-04.jpg · 1600×1000",
      ratio: "16/10",
      alt: {
        fr: "Écrans de Nizam : aujourd'hui, planning, notes et repas du Ramadan",
        en: "Nizam app screens: today, plan, grades and Ramadan food plan",
      },
    },
  },
  {
    id: "gmail-ai-assistant",
    title: "Gmail AI Assistant",
    kind: { fr: "Agent IA · sans serveur", en: "AI agent · serverless" },
    text: {
      fr: "Un agent qui lit Gmail, demande à Gemini quels e-mails comptent et envoie un résumé sur Telegram en derja tunisienne.",
      en: "An agent that reads Gmail, asks Gemini which emails matter and sends a digest on Telegram in Tunisian Derja.",
    },
    did: [
      { fr: "3 niveaux d'urgence ; newsletters et promos ignorées", en: "3 urgency levels; newsletters and promotions ignored" },
      { fr: "6 commandes Telegram pour les rapports et la recherche", en: "6 Telegram commands for on-demand reports and search" },
      { fr: "Résumé chaque jour à 7 h, heure de Tunis, sans serveur ni hébergement", en: "Daily digest at 7 AM Tunisia time, with no server and no hosting cost" },
      { fr: "Le contenu des e-mails est traité comme non fiable ; liste simple si Gemini échoue", en: "Email content is treated as untrusted; plain list if Gemini fails" },
    ],
    stack: ["Apps Script", "Gemini API", "Telegram Bot API"],
    link: { label: readCode, href: `${GITHUB}/Gmail-AI-Assistant` },
    media: {
      kind: "image",
      file: "assets/projects/gmail-ai-assistant.jpg",
      hint: "Drop gmail-ai-assistant.jpg · 1600×1000",
      ratio: "16/10",
      alt: {
        fr: "Gmail AI Assistant : code Apps Script à côté du résumé Telegram, contenu des e-mails masqué",
        en: "Gmail AI Assistant: Apps Script digest code next to the Telegram digest, email content hidden",
      },
    },
  },
  {
    id: "marlow-reed",
    title: "Marlow & Reed",
    kind: { fr: "Front-end e-commerce", en: "E-commerce front end" },
    text: {
      fr: "Le front-end d'une boutique de chaussures en cuir, en ligne sur Vercel : catalogue, favoris, panier et newsletter.",
      en: "The front end of a leather footwear store, live on Vercel: catalogue, wishlist, cart and newsletter.",
    },
    did: [
      { fr: "Catalogue avec pastilles de couleur, favoris et prix soldés", en: "Catalogue with colour swatches, wishlist and sale prices" },
      { fr: "Panier en tiroir : quantités, sous-total, seuil de livraison gratuite", en: "Slide-over cart: quantities, subtotal, free-shipping threshold" },
      { fr: "Inscription à la newsletter avec validation de l'e-mail", en: "Newsletter sign-up with email validation" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    link: { label: { fr: "Voir le site ↗", en: "Visit the site ↗" }, href: "https://e-comerce-ten-rust.vercel.app" },
    media: {
      kind: "image",
      file: "assets/sites/site-01.jpg",
      hint: "Drop site-01.jpg · 1600×1000",
      ratio: "16/10",
      alt: {
        fr: "Boutique Marlow & Reed, section d'accueil",
        en: "Marlow & Reed footwear store, hero section",
      },
    },
  },
  {
    id: "weather-bot",
    title: "Weather bot",
    kind: { fr: "Automatisation · Telegram", en: "Automation · Telegram" },
    text: {
      fr: "Un bot qui récupère la météo et envoie les prévisions tout seul. Fait en deux semaines et partagé sur LinkedIn.",
      en: "A bot that fetches the weather and sends forecasts on its own. Made in two weeks and shared on LinkedIn.",
    },
    did: [
      { fr: "Première version : un workflow n8n relié à une API météo", en: "First version: an n8n workflow connected to a weather API" },
      { fr: "Version actuelle : un bot Telegram sur Cloudflare Workers", en: "Current version: a Telegram bot on Cloudflare Workers" },
    ],
    stack: ["n8n", "Cloudflare Workers", "Telegram Bot API"],
    link: { label: readCode, href: `${GITHUB}/weather_bot.py` },
    media: {
      kind: "image",
      file: "assets/projects/weather-bot.jpg",
      hint: "Drop weather-bot.jpg · 1600×1000",
      ratio: "16/10",
      alt: {
        fr: "Code du bot météo dans l'éditeur Cloudflare, avec son aperçu",
        en: "Weather bot worker code in the Cloudflare editor, with its live preview",
      },
    },
  },
];

/** The other projects, one line each. */
export const shortList: ShortProject[] = [
  {
    id: "lampeonline",
    title: "LampeOnline",
    text: {
      fr: "Boutique de luminaires pour la Tunisie (prix en TND) avec showroom 3D, réglage de la température de couleur et paiement à la livraison.",
      en: "Lighting store for Tunisia (prices in TND) with a 3D showroom, live colour-temperature control and cash on delivery.",
    },
    stack: ["TypeScript", "Three.js", "React Three Fiber"],
    link: { label: readCode, href: `${GITHUB}/e-commerce-LampeOnline-` },
  },
  {
    id: "edupulse",
    title: "EduPulse",
    text: {
      fr: "Plateforme d'apprentissage : espaces admin, professeur et étudiant, gestion des cours et messagerie en temps réel.",
      en: "Learning platform: admin, teacher and student spaces, course management and real-time messaging.",
    },
    stack: ["Symfony 7", "Tailwind CSS", "Mercure"],
    link: { label: readCode, href: `${GITHUB}/eduplus` },
  },
  {
    id: "masrouf",
    title: "Masrouf",
    text: {
      fr: "Suivi des dépenses : transactions, budgets par catégorie, rapports et taux d'épargne sur plusieurs comptes.",
      en: "Expense tracker: transactions, budgets per category, reports and savings rate across several accounts.",
    },
    stack: ["React", "Express", "PostgreSQL", "Prisma"],
    link: { label: readCode, href: `${GITHUB}/Expense-Tracker-Web-Application` },
  },
  {
    id: "antigravity-kit-builder",
    title: "Antigravity Kit Builder",
    text: {
      fr: "Une compétence d'agent IA qui transforme un brief en kit vérifié pour un IDE de code IA : prompt, README, design system, architecture, sécurité, règles.",
      en: "An AI-agent skill that turns a project brief into a verified kit for an AI coding IDE: prompt, README, design system, architecture, security, rules.",
    },
    stack: ["Python", "Playwright", "Mermaid"],
    link: { label: readCode, href: `${GITHUB}/Antigravity-Kit-Builder` },
  },
];

/** The AI section's main piece. Always called a demo: it does not run for a real clinic. */
const clinicDemo: AiDemo = {
  id: "clinic-whatsapp-assistant",
  title: { fr: "Assistant WhatsApp pour cabinet médical", en: "WhatsApp assistant for a doctor's office" },
  badge: { fr: "Démo", en: "Demo" },
  text: {
    fr: "Une démo d'assistant WhatsApp pour un cabinet. Les patients prennent, déplacent ou annulent un rendez-vous en derja, en français ou en arabe, par écrit ou à la voix. Le médecin reçoit un point du matin et donne ses consignes en langage courant. L'agenda, les rappels et les alertes tournent dans le code de la démo ; les réponses du chat sont scénarisées, et rien n'est encore relié à un vrai numéro WhatsApp ni à un vrai agenda.",
    en: "A demo of a WhatsApp assistant for a doctor's office. Patients book, move or cancel appointments in Derja, French or Arabic, by text or voice. The doctor gets a morning briefing and gives orders in plain words. The agenda, reminders and alerts run in the demo code; the chat replies are scripted, and it is not connected to a real WhatsApp number or agenda yet.",
  },
  facts: [
    {
      value: "3",
      label: { fr: "langues : derja, français et arabe, à l'écrit ou à l'oral", en: "languages: Derja, French and Arabic, written or spoken" },
    },
    {
      value: "4",
      label: { fr: "parcours : rendez-vous, rappels, consignes du médecin, urgences", en: "flows: booking, reminders, doctor's orders and emergencies" },
    },
    {
      value: "190",
      label: {
        fr: "en cas d'urgence, le patient est orienté vers le SAMU et le médecin alerté. Jamais de conseil médical",
        en: "on an emergency the patient is told to call the SAMU and the doctor is alerted at once. No medical advice, ever",
      },
    },
  ],
  stack: ["AI agents", "Conversation design", "Scheduling", "Safety rules"],
  link: { label: { fr: "Voir BO Studio ↗", en: "See BO Studio ↗" }, href: "https://oussemabouchahwa.github.io/bo-studio/" },
  media: {
    kind: "image",
    file: "assets/projects/clinic-assistant.jpg",
    hint: "Drop clinic-assistant.jpg · 1600×1000",
    ratio: "16/10",
    alt: {
      fr: "Démo de l'assistant : chat patient, agenda partagé et fil privé du médecin",
      en: "Clinic assistant demo: patient chat, shared agenda and the doctor's private thread",
    },
  },
};

const travelDemo: AiDemo = {
  id: "travel-agency-assistant",
  title: { fr: "Assistant pour agence de voyage", en: "Assistant for a travel agency" },
  badge: { fr: "Démo", en: "Demo" },
  text: {
    fr: "Une démo d'agent IA pour une agence de voyage. Il interroge le voyageur sur son projet (voyageurs, mois, budget, envies), propose un circuit du catalogue de l'agence avec un programme jour par jour et une première estimation, puis cale un appel avec un conseiller. L'équipe reçoit une fiche par demande et un résumé le matin, et les relances partent toutes seules. Démo web avec une agence fictive, pas encore reliée à WhatsApp ni à Instagram ; les réponses montrées sur la capture ont été rédigées pour la démonstration.",
    en: "A demo of an AI agent for a travel agency. It asks travellers about their trip (travellers, month, budget, wishes), proposes a tour from the agency's catalogue with a day-by-day plan and a first estimate, then books a call with an advisor. The team gets a card per enquiry and a morning summary, and follow-ups go out on their own. A web demo with an example agency, not yet connected to WhatsApp or Instagram; the replies in the capture were written for the demonstration.",
  },
  facts: [
    {
      value: "4",
      label: { fr: "étapes par demande : nouvelle, qualifiée, circuit envoyé, appel calé", en: "stages per enquiry: new, qualified, tour sent, call booked" },
    },
    {
      value: "3",
      label: { fr: "niveaux d'intérêt pour l'équipe : chaud, tiède, froid", en: "interest levels for the team: hot, warm, cold" },
    },
    {
      value: "0",
      label: {
        fr: "réservation ou paiement confirmé par l'agent : il passe la main au conseiller, sans remise inventée ni règle de visa",
        en: "bookings or payments confirmed by the agent: it hands over to the advisor, with no invented discount and no visa rules",
      },
    },
  ],
  stack: ["Claude", "AI agents", "Lead qualification", "Follow-ups"],
  link: { label: { fr: "Voir BO Studio ↗", en: "See BO Studio ↗" }, href: "https://oussemabouchahwa.github.io/bo-studio/" },
  media: {
    kind: "image",
    file: "assets/projects/travel-assistant.jpg",
    hint: "Drop travel-assistant.jpg · 1600×1000",
    ratio: "16/10",
    alt: {
      fr: "Démo de l'assistant d'agence de voyage : la conversation d'un voyageur avec une estimation de circuit, à côté du tableau des demandes de l'équipe",
      en: "Travel agency assistant demo: a traveller's chat with a tour estimate, beside the team's board of enquiries",
    },
  },
};

/** AI agent demos, in page order. Both are demos and always say so. */
export const aiDemos: AiDemo[] = [clinicDemo, travelDemo];

/** Automations shown elsewhere on the page, linked from the AI section. */
export const automationIds = ["gmail-ai-assistant", "weather-bot"] as const;
