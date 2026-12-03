import type { Profile } from "./types";

export const profile: Profile = {
  name: "Oussema Bouchahwa",
  location: { fr: "Sfax, Tunisie", en: "Sfax, Tunisia" },
  email: "oussema.bouchahwa@ipsas.tn",
  linkedin: "https://www.linkedin.com/in/bouchahwa-oussema-0216b3264/",
  github: "https://github.com/OussEmabouchahwa",
  hero: {
    role: {
      fr: "Développeur full-stack · agents IA et automatisation",
      en: "Full-stack developer · AI agents and automation",
    },
    phrase: {
      fr: "Élève ingénieur à Sfax. Je code des apps web et mobiles, des agents IA et les automatisations qui les relient. Je monte aussi les vidéos.",
      en: "Engineering student in Sfax. I code web and mobile apps, AI agents and the automations that tie them together. I edit the videos too.",
    },
    status: {
      fr: "Ouvert à l'alternance, au CIVP et aux postes junior",
      en: "Open to alternance, CIVP and junior roles",
    },
  },
  proof: {
    years: { fr: "1,5 an", en: "1.5 years" },
    yearsLabel: {
      fr: "de développement en entreprise, dans trois sociétés",
      en: "of development inside companies, across three of them",
    },
    repos: "120+",
    reposLabel: {
      fr: "projets publics sur GitHub",
      en: "public projects on GitHub",
    },
  },
  about: {
    bio: [
      {
        fr: "Je suis élève ingénieur en informatique à l'IPSAS, à Sfax. J'écris du code qui doit marcher en entreprise : systèmes de réservation, outils internes, applis mobiles et les automatisations qui les relient.",
        en: "I'm a software engineering student at IPSAS in Sfax. I write code that has to work in real companies: booking systems, internal tools, mobile apps and the automations that tie them together.",
      },
      {
        fr: "Je monte aussi des vidéos et je fais des visuels, donc je soigne l'allure d'un produit autant que son fonctionnement. En ce moment, je creuse les agents IA et l'automatisation, et je cherche une équipe où construire des outils utilisés chaque jour.",
        en: "I also edit video and design visuals, so I care about how a product looks and feels as much as how it runs. Right now I'm going deep on AI agents and automation, and I'm looking for a team where I can build tools people use every day.",
      },
    ],
    portrait: {
      kind: "image",
      file: "assets/about/portrait.jpg",
      hint: "Drop portrait.jpg · 1080×1350",
      ratio: "4/5",
      alt: { fr: "Portrait d'Oussema Bouchahwa", en: "Portrait of Oussema Bouchahwa" },
    },
    education: [
      {
        degree: { fr: "Cycle ingénieur, informatique", en: "Engineering cycle, Computer Science" },
        institution: "IPSAS, Sfax",
        detail: { fr: "2e année", en: "2nd year" },
      },
      {
        degree: { fr: "Licence en informatique (MDW)", en: "Bachelor's in Computer Science (MDW)" },
        institution: "ISET Jerba",
        detail: { fr: "2025", en: "2025" },
      },
    ],
    languages: [
      { name: { fr: "Arabe", en: "Arabic" }, level: { fr: "langue maternelle", en: "native" } },
      { name: { fr: "Anglais", en: "English" }, level: { fr: "B2", en: "B2" } },
      { name: { fr: "Français", en: "French" }, level: { fr: "B1", en: "B1" } },
    ],
    certificates: [
      { name: "AI Engineer for Developers Associate", issuer: "DataCamp", month: "2026-06", file: "assets/certs/ai-engineer-for-developers-associate.pdf" },
      { name: "SQL Associate", issuer: "DataCamp", month: "2026-04", file: "assets/certs/sql-associate.pdf" },
      { name: "Introduction to Git", issuer: "DataCamp", month: "2026-06", file: "assets/certs/introduction-to-git.pdf" },
      { name: "Introduction to DAX in Power BI", issuer: "DataCamp", month: "2026-02", file: "assets/certs/introduction-to-dax-power-bi.pdf" },
      { name: "AI-Assisted Coding for Developers", issuer: "DataCamp", month: "2026-02", file: "assets/certs/ai-assisted-coding-for-developers.pdf" },
      { name: "Intermediate SQL", issuer: "DataCamp", month: "2026-02", file: "assets/certs/intermediate-sql.pdf" },
      { name: "Intermediate Java", issuer: "DataCamp", month: "2026-01", file: "assets/certs/intermediate-java.pdf" },
      { name: "Introduction to Object-Oriented Programming in Java", issuer: "DataCamp", month: "2026-01", file: "assets/certs/introduction-to-oop-in-java.pdf" },
      { name: "Introduction to Java", issuer: "DataCamp", month: "2026-01", file: "assets/certs/introduction-to-java.pdf" },
      { name: "Introduction to SQL", issuer: "DataCamp", month: "2025-11", file: "assets/certs/introduction-to-sql.pdf" },
    ],
  },
  footer: {
    fr: "© 2026 Oussema Bouchahwa · Sfax, Tunisie · montage final v2.0 · 25 i/s",
    en: "© 2026 Oussema Bouchahwa · Sfax, Tunisia · final cut v2.0 · 25 fps",
  },
};
