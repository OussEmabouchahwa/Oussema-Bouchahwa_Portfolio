import { FilmScrub } from "@/components/FilmScrub/FilmScrub";
import { MediaSlot } from "@/components/MediaSlot/MediaSlot";
import { PosterRing } from "@/components/PosterRing/PosterRing";
import { Reel } from "@/components/Reel/Reel";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { VideoSlot } from "@/components/VideoSlot/VideoSlot";
import { t, type Locale } from "@/content/i18n";
import { campaign, filmStrip, posters, reels } from "@/content/media";
import { sectionById } from "@/content/sections";
import { ui } from "@/content/ui";
import { assetExists } from "@/lib/assets";
import posterStyles from "@/components/PosterRing/PosterRing.module.css";
import styles from "./VideoSection.module.css";

type VideoSectionProps = { locale: Locale };

const publicPath = (file: string) => `/${file.replace(/^\/+/, "")}`;

export function VideoSection({ locale }: VideoSectionProps) {
  const v = ui.video;
  return (
    <section id="video" className="wrap section" aria-labelledby="h-video">
      <SectionHeader section={sectionById("video")} locale={locale} aside={t(v.tools, locale)} />

      <FilmScrub {...filmStrip} caption={t(v.film, locale)} />

      <div className={styles.reelsHead}>
        <h3 className={styles.h3}>{t(v.reels, locale)}</h3>
        <p className={styles.hint}>
          <span className={styles.hover}>{t(v.reelsHintHover, locale)}</span>
          <span className={styles.tap}>{t(v.reelsHintTap, locale)}</span>
        </p>
      </div>
      <ul className={styles.reels}>
        {reels.map((reel) => (
          <li key={reel.id}>
            {assetExists(reel.media.file) ? (
              <Reel
                id={reel.id}
                src={publicPath(reel.media.file)}
                poster={reel.media.poster ? publicPath(reel.media.poster) : undefined}
                title={t(reel.title, locale)}
                duration={reel.duration}
                labels={{ play: t(v.playReel, locale), pause: t(v.pauseReel, locale) }}
              />
            ) : (
              <VideoSlot media={reel.media} locale={locale} />
            )}
          </li>
        ))}
      </ul>
      <p className={styles.back}>
        <a href="#top" className="text-link">
          {t(v.showreelBack, locale)}
        </a>
      </p>

      <div className={styles.campaign}>
        <div className={styles.campaignText}>
          <h3 className={styles.h3}>{t(campaign.title, locale)}</h3>
          <p className={styles.lead}>{t(campaign.text, locale)}</p>
        </div>
        <div className={styles.campaignMedia}>
          <VideoSlot media={campaign.promo} locale={locale} />
          {campaign.photos.map((photo) => (
            <MediaSlot key={photo.file} media={photo} locale={locale} sizes="(max-width: 899px) 50vw, 360px" />
          ))}
        </div>
      </div>

      <PosterRing
        labels={{
          title: t(v.posters, locale),
          note: t(v.postersNote, locale),
          prev: t(v.prevPoster, locale),
          next: t(v.nextPoster, locale),
        }}
      >
        {posters.map((poster) => (
          <div key={poster.id} className={posterStyles.ringItem}>
            <MediaSlot media={poster.media} locale={locale} className={posterStyles.posterSlot} sizes="200px" />
          </div>
        ))}
      </PosterRing>
    </section>
  );
}
