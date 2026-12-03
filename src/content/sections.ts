import type { Section } from "./types";

/** Page order. Each section is a clip on the sequence; timecodes are where it starts. */
export const sections: Section[] = [
  { id: "top", timecode: "00:00:00:00", track: "V1", title: { fr: "Showreel", en: "Showreel" }, short: { fr: "Showreel", en: "Showreel" } },
  { id: "proof", timecode: "00:00:30:00", track: "V1", title: { fr: "Déjà en entreprise", en: "Already on the job" }, short: { fr: "Preuves", en: "Proof" } },
  { id: "code", timecode: "00:01:00:00", track: "V2", title: { fr: "Ce que je code", en: "What I code" }, short: { fr: "Code", en: "Code" } },
  { id: "ai", timecode: "00:02:00:00", track: "V3", title: { fr: "Agents IA et automatisation", en: "AI agents and automation" }, short: { fr: "Agents IA", en: "AI agents" } },
  { id: "video", timecode: "00:03:00:00", track: "V4", title: { fr: "Ce que je monte", en: "What I edit" }, short: { fr: "Montage", en: "Editing" } },
  { id: "path", timecode: "00:04:00:00", track: "V5", title: { fr: "Parcours et outils", en: "Path and tools" }, short: { fr: "Parcours", en: "Path" } },
  { id: "contact", timecode: "00:05:00:00", track: "V6", title: { fr: "Écrivez-moi.", en: "Write to me." }, short: { fr: "Contact", en: "Contact" } },
];

export function sectionById(id: string): Section {
  const found = sections.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown section ${id}`);
  return found;
}
