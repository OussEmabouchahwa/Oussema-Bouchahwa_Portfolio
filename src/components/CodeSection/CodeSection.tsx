import { MediaSlot } from "@/components/MediaSlot/MediaSlot";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { rushes, shortList } from "@/content/projects";
import { sectionById } from "@/content/sections";
import type { Rush } from "@/content/types";
import { ui } from "@/content/ui";
import styles from "./CodeSection.module.css";

type CodeSectionProps = { locale: Locale };

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function RushItem({ rush, index, locale }: { rush: Rush; index: number; locale: Locale }) {
  return (
    <article id={rush.id} className={`${styles.rush} ${index % 2 ? styles.flip : ""}`} aria-labelledby={`r-${rush.id}`}>
      <div className={styles.capture}>
        <MediaSlot media={rush.media} locale={locale} sizes="(max-width: 1023px) 100vw, 780px" />
      </div>
      <div className={styles.info}>
        <p className={styles.kind}>
          <span className="tc">R{String(index + 1).padStart(2, "0")}</span> {t(rush.kind, locale)}
        </p>
        <h3 id={`r-${rush.id}`} className={styles.title}>
          {rush.title}
        </h3>
        <p className={styles.text}>{t(rush.text, locale)}</p>
        <h4 className={styles.sub}>{t(ui.code.did, locale)}</h4>
        <ul className={styles.did}>
          {rush.did.map((d) => (
            <li key={d.en}>{t(d, locale)}</li>
          ))}
        </ul>
        <p className={styles.stack}>
          <span className="visually-hidden">{t(ui.code.stack, locale)}. </span>
          {rush.stack.join(" · ")}
        </p>
        <a href={rush.link.href} {...external} className="btn">
          {t(rush.link.label, locale)}
        </a>
      </div>
    </article>
  );
}

export function CodeSection({ locale }: CodeSectionProps) {
  return (
    <section id="code" className="wrap section" aria-labelledby="h-code">
      <SectionHeader section={sectionById("code")} locale={locale} />

      <div className={styles.rushes}>
        {rushes.map((rush, i) => (
          <RushItem key={rush.id} rush={rush} index={i} locale={locale} />
        ))}
      </div>

      <div className={styles.more}>
        <div className={styles.moreHead}>
          <h3 className={styles.moreTitle}>{t(ui.code.more, locale)}</h3>
          <a href={profile.github} {...external} className="text-link">
            {t(ui.code.allRepos, locale)}
          </a>
        </div>
        <ul className={styles.list}>
          {shortList.map((p) => (
            <li key={p.id} className={styles.row}>
              <a href={p.link.href} {...external} className={styles.rowLink}>
                <span className={styles.rowTitle}>{p.title} ↗</span>
                <span className={styles.rowText}>{t(p.text, locale)}</span>
                <span className={styles.rowStack}>{p.stack.join(" · ")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
