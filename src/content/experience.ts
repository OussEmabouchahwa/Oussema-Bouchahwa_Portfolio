import type { Job } from "./types";

export const jobs: Job[] = [
  {
    track: "V1",
    company: "Route Insolite",
    place: "Sfax",
    role: { fr: "Développeur full-stack et créateur visuel", en: "Full-stack developer & visual creator" },
    months: 12,
    points: [
      { fr: "Système complet de gestion des réservations multi-destinations (React, SQL).", en: "Built a complete multi-destination reservation management system (React, SQL)." },
      { fr: "Photos clients et montage des vidéos promotionnelles de voyage.", en: "Shot client photography and edited promotional travel videos." },
      { fr: "Direction des visuels des campagnes digitales.", en: "Directed visual assets for digital campaigns." },
    ],
  },
  {
    track: "V2",
    company: "LeadRTech",
    place: "Sfax",
    role: { fr: "Stagiaire ingénieur logiciel", en: "Software engineering intern" },
    months: 6,
    points: [
      { fr: "Développement d'applications web full-stack.", en: "Developed full-stack web applications." },
      { fr: "Optimisation de requêtes SQL sur PostgreSQL.", en: "Optimised SQL queries on PostgreSQL." },
      { fr: "Travail dans le flux de développement de l'équipe.", en: "Worked inside the team's development workflow." },
    ],
  },
  {
    track: "V3",
    company: "Viss Tunisie",
    place: "Sfax",
    role: { fr: "Stagiaire mobile et logiciel", en: "Mobile & software intern" },
    months: 1,
    points: [
      { fr: "Application mobile en Flutter.", en: "Built a mobile application with Flutter." },
      { fr: "Interfaces client dans une équipe agile.", en: "Implemented client UIs in an agile team." },
      { fr: "Intégration d'API REST.", en: "Integrated REST APIs." },
    ],
  },
];
