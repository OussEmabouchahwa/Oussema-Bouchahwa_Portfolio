import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { sectionById } from "@/content/sections";
import { ui } from "@/content/ui";
import { CopyEmail } from "./CopyEmail/CopyEmail";
import styles from "./Contact.module.css";

type ContactProps = { locale: Locale };

export function Contact({ locale }: ContactProps) {
  const links = [
    { label: "LinkedIn", href: profile.linkedin, detail: "in/bouchahwa-oussema" },
    { label: "GitHub", href: profile.github, detail: "OussEmabouchahwa" },
  ];
  return (
    <section id="contact" className="wrap section" aria-labelledby="h-contact">
      <SectionHeader section={sectionById("contact")} locale={locale} />
      <div className={styles.grid}>
        <div>
          <p className={styles.lead}>{t(ui.contact.lead, locale)}</p>
          <CopyEmail
            email={profile.email}
            labels={{
              copy: t(ui.contact.copy, locale),
              copied: t(ui.contact.copied, locale),
              failed: t(ui.contact.copyFailed, locale),
            }}
          />
        </div>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                <span className={styles.linkName}>{link.label} ↗</span>
                <span className={styles.linkDetail}>{link.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
