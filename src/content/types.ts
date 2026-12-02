import type { L } from "./i18n";

export type Media = {
  kind: "image" | "video";
  file: string;
  poster?: string;
  hint: string;
  ratio: `${number}/${number}`;
  label?: string;
  alt?: L;
  fit?: "cover" | "contain";
};

export type Link = { label: L; href: string };

/** A featured code project, shown as a "rush": big capture, what I did, stack, link. */
export type Rush = {
  id: string;
  title: string;
  kind: L;
  text: L;
  did: L[];
  stack: string[];
  link: Link;
  media: Media;
};

/** One line of the short project list. */
export type ShortProject = {
  id: string;
  title: string;
  text: L;
  stack: string[];
  link: Link;
};

export type Fact = { value: string; label: L };

export type AiDemo = {
  id: string;
  title: L;
  badge: L;
  text: L;
  facts: Fact[];
  stack: string[];
  link: Link;
  media: Media;
};

export type Job = {
  track: "V1" | "V2" | "V3";
  company: string;
  place: string;
  role: L;
  months: number;
  points: L[];
};

export type Section = {
  id: string;
  timecode: string;
  track: string;
  title: L;
  /** Short name used on the timeline clips. */
  short: L;
};

export type StackCategory = {
  group: L;
  items: (string | L)[];
};

export type ReelItem = {
  id: string;
  title: L;
  duration: string;
  media: Media;
};

export type PosterItem = {
  id: string;
  media: Media;
};

export type Certificate = { name: string; issuer: string; month: string; file: string };

export type Profile = {
  name: string;
  location: L;
  email: string;
  linkedin: string;
  github: string;
  hero: {
    role: L;
    phrase: L;
    status: L;
  };
  proof: {
    years: L;
    yearsLabel: L;
    repos: string;
    reposLabel: L;
  };
  about: {
    bio: L[];
    portrait: Media;
    education: { degree: L; institution: string; detail: L }[];
    languages: { name: L; level: L }[];
    certificates: Certificate[];
  };
  footer: L;
};
