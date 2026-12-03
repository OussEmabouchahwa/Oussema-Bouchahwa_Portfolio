import { AiSection } from "@/components/AiSection/AiSection";
import { CodeSection } from "@/components/CodeSection/CodeSection";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { Nav } from "@/components/Nav/Nav";
import { PathSection } from "@/components/PathSection/PathSection";
import { Proof } from "@/components/Proof/Proof";
import { Timeline } from "@/components/Timeline/Timeline";
import { VideoSection } from "@/components/VideoSection/VideoSection";
import { t, type Locale } from "@/content/i18n";
import { sections } from "@/content/sections";
import { ui } from "@/content/ui";

type PortfolioProps = { locale: Locale };

/** The whole page: code and AI agents first, then editing. Rendered at "/" (French) and "/en" (English). */
export function Portfolio({ locale }: PortfolioProps) {
  const clips = sections.map((s) => ({ id: s.id, label: t(s.short, locale), timecode: s.timecode }));
  return (
    <>
      <Nav locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <Proof locale={locale} />
        <CodeSection locale={locale} />
        <AiSection locale={locale} />
        <VideoSection locale={locale} />
        <PathSection locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <Timeline
        clips={clips}
        labels={{
          sequence: t(ui.sequence, locale),
          scrubHint: t(ui.scrubHint, locale),
          timecode: t(ui.pageTimecode, locale),
          contact: t(ui.contactMe, locale),
        }}
      />
    </>
  );
}
