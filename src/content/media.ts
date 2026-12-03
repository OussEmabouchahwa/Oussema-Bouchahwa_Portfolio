import type { Media, PosterItem, ReelItem } from "./types";

export const showreel: { media: Media; duration: number } = {
  duration: 90,
  media: {
    kind: "video",
    file: "assets/video/showreel.mp4",
    poster: "assets/video/showreel.jpg",
    hint: "Drop showreel.mp4 · 1920×1080",
    ratio: "16/9",
    label: "SHOWREEL 2026 · 01:30",
    alt: {
      fr: "Showreel 2026 : 90 secondes de reels, de podcasts et de la promo Route Insolite",
      en: "Showreel 2026: 90 seconds of reels, podcasts and the Route Insolite promo",
    },
  },
};

function reel(num: string, title: ReelItem["title"], duration: string): ReelItem {
  return {
    id: `reel-${num}`,
    title,
    duration,
    media: {
      kind: "video",
      file: `assets/reels/reel-${num}.mp4`,
      poster: `assets/reels/reel-${num}.jpg`,
      hint: `Drop reel-${num}.mp4 · 1080×1920`,
      ratio: "9/16",
      label: `REEL ${num}`,
      alt: title,
    },
  };
}

const podcast = { fr: "Reel podcast", en: "Podcast reel" };
const routeInsolite = { fr: "Reel Route Insolite", en: "Route Insolite reel" };

export const reels: ReelItem[] = [
  reel("01", podcast, "00:53"),
  reel("02", podcast, "01:26"),
  reel("03", { fr: "Décoration Djerba · plafond", en: "Décoration Djerba · ceiling" }, "00:14"),
  reel("04", { fr: "Décoration Djerba · rideaux", en: "Décoration Djerba · curtains" }, "00:17"),
  reel("05", routeInsolite, "01:18"),
  reel("06", routeInsolite, "00:14"),
];

export const campaign = {
  title: { fr: "Campagne Route Insolite", en: "Route Insolite campaign" },
  text: {
    fr: "Pour l'agence de voyage : tournage, montage de la promo, photos et affiches.",
    en: "For the travel agency: shooting, cutting the promo, photos and posters.",
  },
  promo: {
    kind: "video",
    file: "assets/video/route-insolite-promo.mp4",
    poster: "assets/video/route-insolite-promo.jpg",
    hint: "Drop route-insolite-promo.mp4 · 478×850",
    ratio: "9/16",
    label: "ROUTE INSOLITE PROMO",
    alt: { fr: "Vidéo promo Route Insolite", en: "Route Insolite promo video" },
  } satisfies Media,
  photos: [1, 2].map(
    (n): Media => ({
      kind: "image",
      file: `assets/photos/photo-0${n}.jpg`,
      hint: `Drop photo-0${n}.jpg · 1080×1350`,
      ratio: "4/5",
      alt: { fr: `Photo de voyage Route Insolite ${n}`, en: `Route Insolite travel photograph ${n}` },
    }),
  ),
};

const posterAlts = [
  { fr: "Affiche de soirée DJ Siiva", en: "DJ Siiva event poster" },
  { fr: "Affiche d'anniversaire DJ Siiva", en: "DJ Siiva birthday poster" },
  { fr: "Affiche Aïd Moubarak, Club Ambassadeurs VESOS TN, IPSAS", en: "Eid Mubarak poster, Club Ambassadeurs VESOS TN, IPSAS" },
  { fr: "Illustration de cerf", en: "Deer artwork" },
  { fr: "Affiche Route Insolite", en: "Route Insolite poster" },
  { fr: "Affiche Route Insolite", en: "Route Insolite poster" },
  { fr: "Affiche Route Insolite", en: "Route Insolite poster" },
  { fr: "Affiche de chapitre Route Insolite", en: "Route Insolite chapter poster" },
];

export const posters: PosterItem[] = posterAlts.map((alt, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: `poster-${num}`,
    media: {
      kind: "image",
      file: `assets/posters/poster-${num}.jpg`,
      hint: `Drop poster-${num}.jpg · 1080×1350`,
      ratio: "4/5",
      alt,
    },
  };
});

/** Film strip rendered in Blender (blender/film_strip.py): numbered WebP frames, scrubbed by scroll. */
export const filmStrip = {
  frames: 72,
  /** 16:9 for wide screens, a 4:5 centre crop for phones. */
  wide: { dir: "assets/3d/film/wide", width: 1280, height: 720 },
  tall: { dir: "assets/3d/film/tall", width: 640, height: 800 },
  /** Shown before the frames load and with reduced motion. */
  still: 36,
};
