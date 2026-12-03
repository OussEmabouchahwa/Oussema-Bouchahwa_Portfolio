import { MediaSlot } from "@/components/MediaSlot/MediaSlot";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { t, type Locale } from "@/content/i18n";
import { aiDemos, automationIds, rushes } from "@/content/projects";
import { sectionById } from "@/content/sections";
import type { AiDemo } from "@/content/types";
import { ui } from "@/content/ui";
import styles from "./AiSection.module.css";

type AiSectionProps = { locale: Locale };

function Demo({ demo, locale }: { demo: AiDemo; locale: Locale }) {
  const titleId = `${demo.id}-title`;
  return (
    <article id={demo.id} className={styles.demo} aria-labelledby={titleId}>
      <div className={styles.screen}>
        <MediaSlot media={demo.media} locale={locale} sizes="(max-width: 1360px) 100vw, 1280px" />
        <span className={styles.badge}>{t(demo.badge, locale)}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.copy}>
          <h3 id={titleId} className={styles.title}>
            {t(demo.title, locale)}
            <span className={styles.titleBadge}> · {t(demo.badge, locale)}</span>
          </h3>
          <p className={styles.text}>{t(demo.text, locale)}</p>
          <p className={styles.stack}>{demo.stack.join(" · ")}</p>
          <a href={demo.link.href} target="_blank" rel="noopener noreferrer" className="btn">
            {t(demo.link.label, locale)}
          </a>
        </div>

        <dl className={styles.facts}>
          {demo.facts.map((fact) => (
            <div key={fact.value} className={styles.fact}>
              <dt className={styles.value}>{fact.value}</dt>
              <dd className={styles.label}>{t(fact.label, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function AiSection({ locale }: AiSectionProps) {
  const automations = rushes.filter((r) => (automationIds as readonly string[]).includes(r.id));
  return (
    <section id="ai" className="wrap section" aria-labelledby="h-ai">
      <SectionHeader section={sectionById("ai")} locale={locale} />

      {aiDemos.map((demo) => (
        <Demo key={demo.id} demo={demo} locale={locale} />
      ))}

      <div className={styles.others}>
        <h3 className={styles.othersTitle}>{t(ui.ai.others, locale)}</h3>
        <ul className={styles.otherList}>
          {automations.map((r) => (
            <li key={r.id}>
              <a href={`#${r.id}`} className={styles.other}>
                <span className={styles.otherName}>{r.title}</span>
                <span className={styles.otherText}>{t(r.text, locale)}</span>
                <span className={styles.jump}>{t(ui.ai.jump, locale)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
