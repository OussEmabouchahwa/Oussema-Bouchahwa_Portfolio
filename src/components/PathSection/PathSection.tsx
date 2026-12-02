import { MediaSlot } from "@/components/MediaSlot/MediaSlot";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { jobs } from "@/content/experience";
import { formatMonth, t, tx, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { sectionById } from "@/content/sections";
import { stackCategories } from "@/content/stack";
import { ui } from "@/content/ui";
import styles from "./PathSection.module.css";

type PathSectionProps = { locale: Locale };

const RULER = [0, 3, 6, 9, 12];

function Experience({ locale }: PathSectionProps) {
  const unit = (m: number) => t(m === 1 ? ui.proof.month : ui.proof.months, locale);
  return (
    <div className={styles.block}>
      <h3 className={styles.h3}>{t(ui.path.experience, locale)}</h3>
      <div className={styles.tracks}>
        <div className={styles.ruler} aria-hidden="true">
          {RULER.map((m) => (
            <span key={m} style={{ left: `${(m / 12) * 100}%` }}>
              {m}
            </span>
          ))}
        </div>
        {jobs.map((job) => (
          <div key={job.company} className={styles.row}>
            <p className={styles.head}>
              <span className={styles.trackId}>{job.track}</span>
              <span className={styles.company}>{job.company}</span>
              <span className={`tc ${styles.duration}`}>
                {job.months} {unit(job.months)}
              </span>
            </p>
            <div className={styles.lane}>
              <span className={styles.clip} style={{ width: `${(job.months / 12) * 100}%` }}>
                <span className={styles.clipText}>{t(job.role, locale)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.note}>{t(ui.path.scale, locale)}</p>

      <ul className={styles.jobs}>
        {jobs.map((job) => (
          <li key={job.company} className={styles.job}>
            <p className={styles.jobTitle}>
              {job.company} <span className={styles.jobPlace}>· {job.place}</span>
            </p>
            <p className={styles.jobRole}>{t(job.role, locale)}</p>
            <ul className={styles.points}>
              {job.points.map((p) => (
                <li key={p.en}>{t(p, locale)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tools({ locale }: PathSectionProps) {
  return (
    <div className={styles.block}>
      <h3 className={styles.h3}>{t(ui.path.tools, locale)}</h3>
      <div className={styles.stack}>
        {stackCategories.map((cat) => (
          <div key={cat.group.en} className={styles.stackRow}>
            <p className={styles.stackHead}>{t(cat.group, locale)}</p>
            <ul className={styles.stackLane}>
              {cat.items.map((item) => (
                <li key={tx(item, "en")} className={styles.tool}>
                  {tx(item, locale)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function About({ locale }: PathSectionProps) {
  const { about } = profile;
  return (
    <div className={`${styles.block} ${styles.about}`}>
      <div className={styles.portrait}>
        <MediaSlot media={about.portrait} locale={locale} sizes="(max-width: 899px) 100vw, 360px" />
      </div>
      <div className={styles.bio}>
        <h3 className={styles.h3}>{t(ui.path.about, locale)}</h3>
        {about.bio.map((p) => (
          <p key={p.en} className={styles.bioText}>
            {t(p, locale)}
          </p>
        ))}
        <dl className={styles.facts}>
          <dt>{t(ui.path.education, locale)}</dt>
          {about.education.map((e) => (
            <dd key={e.institution}>
              {t(e.degree, locale)} · {e.institution} · {t(e.detail, locale)}
            </dd>
          ))}
          <dt>{t(ui.path.languages, locale)}</dt>
          <dd>{about.languages.map((l) => `${t(l.name, locale)} (${t(l.level, locale)})`).join(" · ")}</dd>
        </dl>
        <h4 className={styles.certTitle}>{t(ui.path.certificates, locale)}</h4>
        <ul className={styles.certs}>
          {about.certificates.map((c) => (
            <li key={c.file}>
              <a href={`/${c.file}`} target="_blank" rel="noopener noreferrer" className={styles.cert}>
                <span>{c.name}</span>
                <span className="tc">{formatMonth(c.month, locale)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PathSection({ locale }: PathSectionProps) {
  return (
    <section id="path" className="wrap section" aria-labelledby="h-path">
      <SectionHeader section={sectionById("path")} locale={locale} />
      <Experience locale={locale} />
      <Tools locale={locale} />
      <About locale={locale} />
    </section>
  );
}
