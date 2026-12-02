"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Reel.module.css";

type ReelProps = {
  id: string;
  src: string;
  poster?: string;
  title: string;
  duration: string;
  labels: { play: string; pause: string };
};

const PLAY_EVENT = "reel:play";

/** A vertical reel: plays muted on hover with a fine pointer, on tap otherwise. One at a time. */
export function Reel({ id, src, poster, title, duration, labels }: ReelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    hoverRef.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) videoRef.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, [id]);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id }));
    void video.play().catch(() => undefined);
  };

  const pause = () => videoRef.current?.pause();

  const toggle = () => (videoRef.current?.paused ? play() : pause());

  return (
    <figure className={styles.reel}>
      <div
        className={styles.frame}
        onPointerEnter={() => hoverRef.current && play()}
        onPointerLeave={() => hoverRef.current && pause()}
      >
        {/* A lazy image instead of the video poster attribute, which would load all six at once. */}
        {poster ? (
          <Image className={styles.poster} src={poster} alt="" fill sizes="(max-width: 719px) 58vw, 220px" />
        ) : null}
        <video
          ref={videoRef}
          className={`${styles.video} ${playing ? styles.live : ""}`}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-label={`${playing ? labels.pause : labels.play} ${title}`}
          aria-pressed={playing}
        >
          <span className={styles.icon} aria-hidden="true">
            {playing ? (
              <svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
            ) : (
              <svg viewBox="0 0 24 24"><polygon points="7 4 20 12 7 20" /></svg>
            )}
          </span>
        </button>
      </div>
      <figcaption className={styles.caption}>
        <span>{title}</span>
        <span className="tc">{duration}</span>
      </figcaption>
    </figure>
  );
}
