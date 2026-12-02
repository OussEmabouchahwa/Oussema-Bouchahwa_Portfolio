export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

/** A string written in both languages. Both are required, so FR and EN never drift apart. */
export type L = Record<Locale, string>;

export function t(value: L, locale: Locale): string {
  return value[locale];
}

/** Home path of each locale: French at "/", English at "/en". */
export const homePath: Record<Locale, string> = { fr: "/", en: "/en" };

/** "2026-06" → "juin 2026" / "Jun 2026", computed at build time. */
export function formatMonth(isoMonth: string, locale: Locale): string {
  const [year, month] = isoMonth.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** For lists where most entries are proper nouns (tool names) and only some need translating. */
export function tx(value: string | L, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}
