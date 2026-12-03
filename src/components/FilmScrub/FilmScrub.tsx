"use client";

import { useEffect, useRef } from "react";
import { secondsToTimecode } from "@/lib/timecode";
import styles from "./FilmScrub.module.css";

type FrameSet = { dir: string; width: number; height: number };

type FilmScrubProps = {
  frames: number;
  wide: FrameSet;
  tall: FrameSet;
  still: number;
  caption: string;
};

const pad = (n: number) => String(n).padStart(3, "0");
export const frameSrc = (set: FrameSet, n: number) => `/${set.dir}/f-${pad(n)}.webp`;

/** Draw an image so it covers the canvas, centred (like object-fit: cover). */
function drawCover(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
}

const isLoaded = (img?: HTMLImageElement) => Boolean(img?.complete && img.naturalWidth);

/** The loaded frame closest to i, or -1 while none has arrived. */
function nearestLoaded(images: HTMLImageElement[], i: number) {
  for (let d = 0; d < images.length; d++) {
    if (isLoaded(images[i - d])) return i - d;
    if (isLoaded(images[i + d])) return i + d;
  }
  return -1;
}

/** Request every frame, the still first and then outwards from it. */
function loadFrames(images: HTMLImageElement[], set: FrameSet, frames: number, still: number, onload: () => void) {
  const order = Array.from({ length: frames }, (_, i) => i).sort((a, b) => Math.abs(a - still) - Math.abs(b - still));
  for (const i of order) {
    const img = new Image();
    img.decoding = "async";
    img.onload = onload;
    img.src = frameSrc(set, i + 1);
    images[i] = img;
  }
}

/** How far the pinned stage has travelled through its tall container, 0 to 1. */
function progressOf(container: HTMLElement, stage: HTMLElement) {
  const rect = container.getBoundingClientRect();
  const run = rect.height - stage.offsetHeight;
  return run > 0 ? Math.min(1, Math.max(0, -rect.top / run)) : 0;
}

/** A film strip rendered in Blender, advanced frame by frame by the page scroll. */
export function FilmScrub({ frames, wide, tall, still, caption }: FilmScrubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!container || !stage || !canvas) return;
    // Reduced motion keeps the still picture: no pinning, nothing loads.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const set = window.matchMedia("(min-width: 720px)").matches ? wide : tall;
    const images: HTMLImageElement[] = [];
    let shown = -1;
    let raf = 0;

    const render = (force = false) => {
      raf = 0;
      const target = Math.round(progressOf(container, stage) * (frames - 1));
      const i = nearestLoaded(images, target);
      if (i < 0 || (i === shown && !force)) return;
      shown = i;
      drawCover(canvas, images[i]);
      canvas.dataset.ready = "true";
      if (tcRef.current) tcRef.current.textContent = secondsToTimecode(i / 25);
      if (countRef.current) countRef.current.textContent = `F ${pad(i + 1)} / ${pad(frames)}`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(() => render());
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      render(true);
    };

    // Fetch the frames once the strip is about a screen away.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        loadFrames(images, set, frames, still, schedule);
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(container);

    const sizer = new ResizeObserver(resize);
    sizer.observe(canvas);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      near.disconnect();
      sizer.disconnect();
      window.removeEventListener("scroll", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [frames, wide, tall, still]);

  return (
    <div ref={containerRef} className={styles.scrub}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.screen}>
          <picture>
            <source media="(min-width: 720px)" srcSet={frameSrc(wide, still)} width={wide.width} height={wide.height} />
            {/* Pre-encoded WebP frames: the still is the no-JS and reduced-motion view. */}
            <img
              className={styles.still}
              src={frameSrc(tall, still)}
              width={tall.width}
              height={tall.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </picture>
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
          <span className={`tc ${styles.tc}`} aria-hidden="true">
            <span ref={tcRef}>{secondsToTimecode(still / 25)}</span>
            <span ref={countRef}>{`F ${pad(still)} / ${pad(frames)}`}</span>
          </span>
        </div>
        <p className={styles.caption}>{caption}</p>
      </div>
    </div>
  );
}
