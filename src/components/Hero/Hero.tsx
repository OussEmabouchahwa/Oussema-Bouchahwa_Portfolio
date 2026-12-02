import { HeroMonitor } from "@/components/HeroMonitor/HeroMonitor";
import { VideoSlot } from "@/components/VideoSlot/VideoSlot";
import { t, type Locale } from "@/content/i18n";
import { showreel } from "@/content/media";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { assetExists } from "@/lib/assets";
import styles from "./Hero.module.css";

type HeroProps = { locale: Locale };

const publicPath = (file: string) => (file.startsWith("/") ? file : `/${file}`);

export function Hero({ locale }: HeroProps) {
  const { media, duration } = showreel;
  const m = ui.monitor;
  return (
    <section id="top" className={`wrap ${styles.hero}`} aria-labelledby="hero-name">
      <h1 id="hero-name" className={styles.name}>
        {profile.name}
      </h1>

      <div className={styles.grid}>
        <div className={styles.monitor}>
          {assetExists(media.file) ? (
            <HeroMonitor
              src={publicPath(media.file)}
              poster={media.poster ? publicPath(media.poster) : undefined}
              duration={duration}
              alt={media.alt ? t(media.alt, locale) : media.hint}
              title={media.label ?? "SHOWREEL"}
              labels={{
                play: t(m.play, locale),
                pause: t(m.pause, locale),
                soundOn: t(m.soundOn, locale),
                soundOff: t(m.soundOff, locale),
                seek: t(m.seek, locale),
              }}
            />
          ) : (
            <VideoSlot media={media} locale={locale} />
          )}
        </div>

        <div className={styles.side}>
          <p className={styles.role}>{t(profile.hero.role, locale)}</p>
          <div className={styles.pitch}>
            <p className={styles.phrase}>{t(profile.hero.phrase, locale)}</p>
            <div className={styles.actions}>
              <a href="#code" className="btn btn-primary">
                {t(ui.seeProjects, locale)}
              </a>
              <a href="#contact" className="btn">
                {t(ui.contactMe, locale)}
              </a>
            </div>
            <p className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {t(profile.hero.status, locale)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
