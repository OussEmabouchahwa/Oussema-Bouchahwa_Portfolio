import { describe, expect, it } from "vitest";
import { aiDemos, rushes, shortList } from "./projects";
import { jobs } from "./experience";
import { sections } from "./sections";
import { showreel, reels, campaign, posters } from "./media";
import { profile } from "./profile";
import { ui } from "./ui";
import { stackCategories } from "./stack";
import { timecodeToSeconds } from "@/lib/sequence";
import type { Media } from "./types";

/** Walks any content value and returns every { fr, en } pair in it. */
function localized(value: unknown, out: { fr: string; en: string }[] = []) {
  if (Array.isArray(value)) value.forEach((v) => localized(v, out));
  else if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if (typeof obj.fr === "string" && typeof obj.en === "string") out.push({ fr: obj.fr, en: obj.en });
    else Object.values(obj).forEach((v) => localized(v, out));
  }
  return out;
}

describe("Content model", () => {
  it("has the four featured rushes in brief order, each complete", () => {
    expect(rushes.map((r) => r.id)).toEqual(["nizam", "gmail-ai-assistant", "marlow-reed", "weather-bot"]);
    for (const r of rushes) {
      expect(r.did.length).toBeGreaterThan(0);
      expect(r.stack.length).toBeGreaterThan(0);
      expect(r.link.href).toMatch(/^https:\/\//);
    }
  });

  it("keeps project ids unique across rushes, short list and the AI demo", () => {
    const ids = [...rushes, ...shortList, ...aiDemos].map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every media slot a unique path under assets/", () => {
    const slots: Media[] = [
      profile.about.portrait,
      ...aiDemos.map((d) => d.media),
      ...rushes.map((r) => r.media),
      showreel.media,
      ...reels.map((r) => r.media),
      campaign.promo,
      ...campaign.photos,
      ...posters.map((p) => p.media),
    ];
    const paths = slots.map((m) => m.file);
    paths.forEach((p) => expect(p).toMatch(/^assets\//));
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("keeps jobs at 12, 6 and 1 months", () => {
    expect(jobs.map((j) => j.months)).toEqual([12, 6, 1]);
  });

  it("always calls the clinic and travel assistants demos", () => {
    expect(aiDemos.map((d) => d.id)).toEqual(["clinic-whatsapp-assistant", "travel-agency-assistant"]);
    for (const demo of aiDemos) {
      expect(demo.badge.fr).toBe("Démo");
      expect(demo.text.fr.toLowerCase()).toContain("démo");
      expect(demo.text.en.toLowerCase()).toContain("demo");
    }
  });

  it("lists certificates with unique PDF files under assets/certs/", () => {
    const files = profile.about.certificates.map((c) => c.file);
    files.forEach((f) => expect(f).toMatch(/^assets\/certs\/.+\.pdf$/));
    expect(new Set(files).size).toBe(files.length);
  });

  it("has unique section ids, increasing timecodes and the brief order", () => {
    expect(sections.map((s) => s.id)).toEqual(["top", "proof", "code", "ai", "video", "path", "contact"]);
    const seconds = sections.map((s) => timecodeToSeconds(s.timecode));
    seconds.slice(1).forEach((s, i) => expect(s).toBeGreaterThan(seconds[i]));
  });

  it("writes every string in both French and English", () => {
    const pairs = localized([profile, rushes, shortList, aiDemos, jobs, sections, reels, campaign, posters, ui, stackCategories]);
    expect(pairs.length).toBeGreaterThan(100);
    for (const { fr, en } of pairs) {
      expect(fr.trim()).not.toBe("");
      expect(en.trim()).not.toBe("");
    }
  });

  it("avoids banned words in both languages", () => {
    const text = JSON.stringify(localized([profile, rushes, shortList, aiDemos, ui])).toLowerCase();
    for (const word of ["passionate", "passionné", "ninja", "rockstar", "cutting-edge", "seamless", "leverage"]) {
      expect(text).not.toContain(word);
    }
  });
});
