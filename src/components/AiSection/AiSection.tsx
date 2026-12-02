import { MediaSlot } from "@/components/MediaSlot/MediaSlot";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { t, type Locale } from "@/content/i18n";
import { aiDemo, automationIds, rushes } from "@/content/projects";
import { sectionById } from "@/content/sections";
import { ui } from "@/content/ui";
import styles from "./AiSection.module.css";

type AiSectionProps = { locale: Locale };

export function AiSection({ locale }: AiSectionProps) {
  const automations = rushes.filter((r) => (automationIds as readonly string[]).includes(r.id));
  return (
    <section id="ai" className="wrap section" aria-labelledby="h-ai">
      <SectionHeader section={sectionById("ai")} locale={locale} />

      <article aria-labelledby="ai-demo-title">
        <div className={styles.screen}>
          <MediaSlot media={aiDemo.media} locale={locale} sizes="(max-width: 1360px) 100vw, 1280px" />
          <span className={styles.badge}>{t(aiDemo.badge, locale)}</span>
        </div>

        <div className={styles.body}>
          <div className={styles.copy}>
            <h3 id="ai-demo-title" className={styles.title}>
              {t(aiDemo.title, locale)}
              <span className={styles.titleBadge}> · {t(aiDemo.badge, locale)}</span>
            </h3>
            <p className={styles.text}>{t(aiDemo.text, locale)}</p>
            <p className={styles.stack}>{aiDemo.stack.join(" · ")}</p>
            <a href={aiDemo.link.href} target="_blank" rel="noopener noreferrer" className="btn">
              {t(aiDemo.link.label, locale)}
            </a>
          </div>

          <dl className={styles.facts}>
            {aiDemo.facts.map((fact) => (
              <div key={fact.value} className={styles.fact}>
                <dt className={styles.value}>{fact.value}</dt>
                <dd className={styles.label}>{t(fact.label, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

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
