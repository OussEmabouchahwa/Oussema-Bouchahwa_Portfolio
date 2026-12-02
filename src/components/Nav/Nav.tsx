import { homePath, locales, t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { sections } from "@/content/sections";
import { ui } from "@/content/ui";
import styles from "./Nav.module.css";

type NavProps = { locale: Locale };

export function Nav({ locale }: NavProps) {
  const links = sections.filter((s) => s.id !== "top");
  return (
    <header className={styles.header}>
      <a href="#main" className={styles.skip}>
        {t(ui.skip, locale)}
      </a>
      <div className={`wrap ${styles.bar}`}>
        <a href="#top" className={styles.brand}>
          <span className={styles.rec} aria-hidden="true" />
          {profile.name}
        </a>

        <nav aria-label={t(ui.mainNav, locale)} className={styles.nav}>
          <ul className={styles.links}>
            {links.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={styles.link}>
                  {t(s.short, locale)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t(ui.language, locale)}>
          <ul className={styles.langs}>
            {locales.map((l) => (
              <li key={l}>
                <a
                  href={homePath[l]}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === locale ? "page" : undefined}
                  className={styles.lang}
                >
                  {l.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
