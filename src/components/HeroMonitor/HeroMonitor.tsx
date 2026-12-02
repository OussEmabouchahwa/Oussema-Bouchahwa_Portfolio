"use client";

import Image from "next/image";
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
  const tcRef = useRef<HTMLSpanElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);

  // The timecode and seek bar change every frame: write them directly instead of re-rendering.
  const showTime = (seconds: number) => {
    const tc = secondsToTimecode(seconds);
    if (tcRef.current) tcRef.current.textContent = tc;
    if (seekRef.current) {
      seekRef.current.value = String(Math.min(seconds, duration));
      seekRef.current.setAttribute("aria-valuetext", tc);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let frame = 0;
    const tick = () => {
      showTime(video.currentTime);
      frame = video.paused ? 0 : requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      showTime(video.currentTime);
    };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("seeked", onPause);

    // Muted autoplay only when motion is welcome and the visitor is not saving data.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let observer: IntersectionObserver | null = null;
    // Start after the page has loaded and gone idle, so the video never competes with first paint.
    const start = () => {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      });
      observer.observe(video);
    };
    let idle = 0;
    const schedule = () => {
      idle = window.setTimeout(start, 1200);
    };
    if (!reduced && !saveData) {
      if (document.readyState === "complete") schedule();
      else window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(idle);
      observer?.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("seeked", onPause);
      if (frame) cancelAnimationFrame(frame);
    };
    // showTime only touches refs; it is stable for the life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    showTime(value);
  };

  return (
    <div className={styles.monitor}>
      <div className={styles.screen}>
        {/* Responsive, preloaded poster: it is the LCP element, so it must not be a full-size JPG. */}
        {poster ? (
          <Image
            className={styles.poster}
            src={poster}
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 980px"
          />
        ) : null}
        <video
          ref={videoRef}
          className={`${styles.video} ${playing ? styles.live : ""}`}
          src={src}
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
        <span ref={tcRef} className={`tc ${styles.tc}`}>
          00:00:00:00
        </span>
        <input
          type="range"
          className={styles.seek}
          min={0}
          max={duration}
          step={0.04}
          ref={seekRef}
          defaultValue={0}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label={labels.seek}
          aria-valuetext="00:00:00:00"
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
