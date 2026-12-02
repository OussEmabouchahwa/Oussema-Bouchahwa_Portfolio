import { t, type Locale } from "@/content/i18n";
import type { Section } from "@/content/types";
import styles from "./SectionHeader.module.css";

type SectionHeaderProps = { section: Section; locale: Locale; aside?: string };

/** A track head: the title is the dominant element; track and timecode sit on its baseline. */
export function SectionHeader({ section, locale, aside }: SectionHeaderProps) {
  return (
    <header className={styles.head}>
      <h2 id={`h-${section.id}`} className={styles.title}>
        {t(section.title, locale)}
      </h2>
      <p className={styles.meta}>
        <span className={styles.track}>{section.track}</span>
        <span className="tc">{section.timecode}</span>
        {aside ? <span className={styles.aside}>{aside}</span> : null}
      </p>
    </header>
  );
}
