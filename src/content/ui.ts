import type { L } from "./i18n";

/** Interface words: buttons, labels and accessible names. Facts live in the other content files. */
export const ui = {
  skip: { fr: "Aller au contenu", en: "Skip to content" },
  mainNav: { fr: "Sections", en: "Sections" },
  language: { fr: "Langue", en: "Language" },
  contactMe: { fr: "Me contacter", en: "Contact me" },
  seeProjects: { fr: "Voir mes projets", en: "See my projects" },
  sequence: { fr: "Séquence de la page", en: "Page sequence" },
  scrubHint: {
    fr: "Faites glisser sur la séquence pour parcourir la page",
    en: "Drag along the sequence to move through the page",
  },
  pageTimecode: { fr: "Position dans la page", en: "Position on the page" },
  monitor: {
    play: { fr: "Lire le showreel", en: "Play the showreel" },
    pause: { fr: "Mettre en pause", en: "Pause" },
    soundOn: { fr: "Activer le son", en: "Sound on" },
    soundOff: { fr: "Couper le son", en: "Mute" },
    seek: { fr: "Position dans le showreel", en: "Showreel position" },
  },
  proof: {
    github: { fr: "Voir mon GitHub ↗", en: "See my GitHub ↗" },
    months: { fr: "mois", en: "months" },
    month: { fr: "mois", en: "month" },
  },
  code: {
    did: { fr: "Ce que j'ai fait", en: "What I did" },
    stack: { fr: "Stack", en: "Stack" },
    more: { fr: "Aussi sur GitHub", en: "Also on GitHub" },
    allRepos: { fr: "Tous les dépôts ↗", en: "All repositories ↗" },
  },
  video: {
    reels: { fr: "Reels verticaux", en: "Vertical reels" },
    reelsHintHover: {
      fr: "Survolez un reel pour le lire sans son, cliquez pour l'arrêter.",
      en: "Hover a reel to play it muted, click to stop it.",
    },
    reelsHintTap: { fr: "Touchez un reel pour le lire sans son.", en: "Tap a reel to play it muted." },
    playReel: { fr: "Lire", en: "Play" },
    pauseReel: { fr: "Pause", en: "Pause" },
    posters: { fr: "Affiches", en: "Posters" },
    postersNote: {
      fr: "8 affiches que j'ai conçues. Flèches pour tourner.",
      en: "8 posters I designed. Use the arrows to turn.",
    },
    prevPoster: { fr: "Affiche précédente", en: "Previous poster" },
    nextPoster: { fr: "Affiche suivante", en: "Next poster" },
    showreelBack: { fr: "Le showreel complet est en haut de page ↑", en: "The full showreel is at the top ↑" },
    tools: { fr: "Premiere Pro · After Effects · Photoshop", en: "Premiere Pro · After Effects · Photoshop" },
    film: {
      fr: "16 images de mon travail sur une pellicule. Faites défiler pour l'avancer image par image. Rendu dans Blender.",
      en: "16 frames of my work on a film strip. Scroll to advance it frame by frame. Rendered in Blender.",
    },
  },
  ai: {
    others: { fr: "Mes autres automatisations", en: "My other automations" },
    jump: { fr: "voir le projet ↑", en: "see the project ↑" },
  },
  path: {
    experience: { fr: "Expérience", en: "Experience" },
    scale: { fr: "Longueur du clip = durée du poste, de 0 à 12 mois", en: "Clip length = time in the role, 0 to 12 months" },
    tools: { fr: "Outils", en: "Tools" },
    about: { fr: "Moi", en: "About" },
    education: { fr: "Formation", en: "Education" },
    languages: { fr: "Langues", en: "Languages" },
    certificates: { fr: "Certificats DataCamp", en: "DataCamp certificates" },
  },
  contact: {
    lead: {
      fr: "Alternance, CIVP, poste junior ou un projet à monter : un e-mail suffit.",
      en: "Alternance, CIVP, a junior role or a project to cut: one email is enough.",
    },
    copy: { fr: "Copier l'e-mail", en: "Copy email" },
    copied: { fr: "Copié", en: "Copied" },
    copyFailed: { fr: "Sélectionnez l'adresse puis copiez-la", en: "Select the address and copy it" },
  },
} satisfies Record<string, L | Record<string, L>>;
