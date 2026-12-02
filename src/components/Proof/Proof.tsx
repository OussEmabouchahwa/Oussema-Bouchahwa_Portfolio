import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { jobs } from "@/content/experience";
import { t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { sectionById } from "@/content/sections";
import { ui } from "@/content/ui";
import styles from "./Proof.module.css";

type ProofProps = { locale: Locale };

export function Proof({ locale }: ProofProps) {
  const { proof } = profile;
  const unit = (months: number) => t(months === 1 ? ui.proof.month : ui.proof.months, locale);
  return (
    <section id="proof" className="wrap section" aria-labelledby="h-proof">
      <SectionHeader section={sectionById("proof")} locale={locale} />

      <div className={styles.grid}>
        <div className={styles.years}>
          <p className={styles.big}>{t(proof.years, locale)}</p>
          <p className={styles.label}>{t(proof.yearsLabel, locale)}</p>

          <div className={styles.lane} aria-hidden="true">
            {jobs.map((job) => (
              <span key={job.company} className={styles.segment} style={{ flexGrow: job.months }} />
            ))}
          </div>
          <ul className={styles.legend}>
            {jobs.map((job) => (
              <li key={job.company} className={styles.item}>
                <span className={styles.company}>{job.company}</span>
                <span className="tc">
                  {job.months} {unit(job.months)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.repos}>
          <p className={styles.big}>{proof.repos}</p>
          <p className={styles.label}>{t(proof.reposLabel, locale)}</p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
            {t(ui.proof.github, locale)}
          </a>
        </div>
      </div>
    </section>
  );
}
