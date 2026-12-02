"use client";

import { useEffect, useRef, useState } from "react";
import { secondsToTimecode } from "@/lib/timecode";
import styles from "./HeroMonitor.module.css";

type HeroMonitorProps = {
  src: string;
  poster?: string;
  duration: number;
  alt: string;
  title: string;
  labels: { play: string; pause: string; soundOn: string; soundOff: string; seek: string };
};

/** Program monitor: the showreel plays muted, with a timecode read from the video itself. */
export function HeroMonitor({ src, poster, duration, alt, title, labels }: HeroMonitorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let frame = 0;
    const tick = () => {
      setTime(video.currentTime);
      frame = video.paused ? 0 : requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      setTime(video.currentTime);
    };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("seeked", onPause);

    // Muted autoplay only when motion is welcome and the visitor is not saving data.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let observer: IntersectionObserver | null = null;
    if (!reduced && !saveData) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      });
      observer.observe(video);
    }

    return () => {
      observer?.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("seeked", onPause);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) void video.play().catch(() => undefined);
  };

  const seek = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = value;
    setTime(value);
  };

  return (
    <div className={styles.monitor}>
      <div className={styles.screen}>
        <video
          ref={videoRef}
          className={styles.video}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={alt}
          onClick={toggle}
        />
        <span className={styles.chip} aria-hidden="true">
          <span className={playing ? styles.recOn : styles.rec} />
          {title}
        </span>
      </div>
      <div className={styles.transport}>
        <button type="button" className={styles.ctrl} onClick={toggle} aria-label={playing ? labels.pause : labels.play}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="7 4 20 12 7 20" /></svg>
          )}
        </button>
        <span className={`tc ${styles.tc}`}>{secondsToTimecode(time)}</span>
        <input
          type="range"
          className={styles.seek}
          min={0}
          max={duration}
          step={0.04}
          value={Math.min(time, duration)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label={labels.seek}
          aria-valuetext={secondsToTimecode(time)}
        />
        <span className={`tc ${styles.total}`}>{secondsToTimecode(duration)}</span>
        <button type="button" className={styles.ctrl} onClick={toggleSound} aria-label={muted ? labels.soundOn : labels.soundOff} aria-pressed={!muted}>
          {muted ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="4 9 8 9 13 5 13 19 8 15 4 15" /><path d="M17 9l4 6M21 9l-4 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="4 9 8 9 13 5 13 19 8 15 4 15" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          )}
        </button>
      </div>
    </div>
  );
}
