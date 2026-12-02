import { ImageResponse } from "next/og";
import { t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";

export const ogSize = { width: 1200, height: 630 };

// next/og renders outside the CSS cascade, so the token values are repeated here.
const BG = "#0E1013";
const FG = "#ECEAE5";
const FG2 = "#A9AEB5";
const TAPE = "#F2B33D";
const CLIP = "#22272D";

export function renderOg(locale: Locale) {
  return new ImageResponse(
    (
      <div style={{ background: BG, width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 80px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: FG2, fontSize: 26 }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: TAPE }} />
          TC 00:00:00:00
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 600, color: FG, letterSpacing: "-0.05em", lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 34, color: FG2, marginTop: 28, maxWidth: 980 }}>{t(profile.hero.phrase, locale)}</div>
        </div>
        <div style={{ display: "flex", height: 10, background: CLIP, borderRadius: 4 }}>
          <div style={{ width: "34%", background: TAPE, borderRadius: 4 }} />
        </div>
      </div>
    ),
    ogSize,
  );
}
