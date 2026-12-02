import { t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import styles from "./Footer.module.css";

type FooterProps = { locale: Locale };

export function Footer({ locale }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <p className={styles.text}>{t(profile.footer, locale)}</p>
      </div>
    </footer>
  );
}
