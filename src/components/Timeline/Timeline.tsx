"use client";

import { useEffect, useRef, useState } from "react";
import { secondsToTimecode } from "@/lib/timecode";
import { timecodeToSeconds, sequenceSeconds } from "@/lib/sequence";
import styles from "./Timeline.module.css";

export type TimelineClip = { id: string; label: string; timecode: string };

type TimelineProps = {
  clips: TimelineClip[];
  labels: { sequence: string; scrubHint: string; timecode: string; contact: string };
};

type Geometry = { tops: number[]; docHeight: number; maxScroll: number };

function measure(ids: string[]): Geometry {
  const docHeight = document.documentElement.scrollHeight;
  const tops = ids.map((id, i) => (i === 0 ? 0 : (document.getElementById(id)?.offsetTop ?? 0)));
  return { tops, docHeight, maxScroll: Math.max(1, docHeight - window.innerHeight) };
}

/** Fixed sequence bar: the playhead follows the scroll, and dragging along it scrubs the page. */
export function Timeline({ clips, labels }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLSpanElement>(null);
  const geo = useRef<Geometry | null>(null);
  const drag = useRef({ active: false, moved: false, startX: 0 });
  const [widths, setWidths] = useState<number[]>(() => clips.map(() => 1));
  const [active, setActive] = useState(0);
  const [tc, setTc] = useState(clips[0]?.timecode ?? "00:00:00:00");

  useEffect(() => {
    const ids = clips.map((c) => c.id);
    const starts = clips.map((c) => timecodeToSeconds(c.timecode));
    let frame = 0;

    const relayout = () => {
      const g = measure(ids);
      geo.current = g;
      setWidths(g.tops.map((top, i) => Math.max(1, (g.tops[i + 1] ?? g.docHeight) - top)));
    };

    const update = () => {
      frame = 0;
      const g = geo.current;
      const track = trackRef.current;
      if (!g || !track) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / g.maxScroll));
      // The read line moves from the top to the bottom of the viewport as the page scrolls.
      const y = progress * g.docHeight;
      let i = 0;
      while (i < g.tops.length - 1 && y >= g.tops[i + 1]) i += 1;
      const end = g.tops[i + 1] ?? g.docHeight;
      const within = Math.min(1, (y - g.tops[i]) / Math.max(1, end - g.tops[i]));
      const nextStart = starts[i + 1] ?? sequenceSeconds;
      setActive(i);
      setTc(secondsToTimecode(starts[i] + within * (nextStart - starts[i])));
      // Clips have a minimum width, so the playhead is placed inside the active clip.
      const clip = track.children[i] as HTMLElement | undefined;
      if (headRef.current && clip) headRef.current.style.left = `${clip.offsetLeft + within * clip.offsetWidth}px`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      relayout();
      schedule();
    };

    relayout();
    update();
    const observer = new ResizeObserver(onResize);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [clips]);

  const scrubTo = (clientX: number) => {
    const track = trackRef.current;
    const g = geo.current;
    if (!track || !g) return;
    const x = clientX - track.getBoundingClientRect().left;
    const clipEls = Array.from(track.querySelectorAll<HTMLElement>("a[data-sec]"));
    let i = clipEls.findIndex((el) => x < el.offsetLeft + el.offsetWidth);
    if (i < 0) i = clipEls.length - 1;
    const el = clipEls[i];
    const within = Math.min(1, Math.max(0, (x - el.offsetLeft) / el.offsetWidth));
    const end = g.tops[i + 1] ?? g.docHeight;
    const y = g.tops[i] + within * (end - g.tops[i]);
    window.scrollTo({ top: (y / g.docHeight) * g.maxScroll, behavior: "instant" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { active: true, moved: false, startX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    if (!d.moved && Math.abs(e.clientX - d.startX) < 4) return;
    d.moved = true;
    scrubTo(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    d.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    // A tap without movement scrubs to that point too; links still work from the keyboard.
    if (!d.moved) scrubTo(e.clientX);
  };

  return (
    <div className={styles.bar}>
      <div className={`wrap ${styles.inner}`}>
        <nav className={styles.sequence} aria-label={labels.sequence}>
          <span className={`tc ${styles.tc}`} aria-label={labels.timecode} title={labels.timecode}>
            <span className={styles.rec} aria-hidden="true" />
            {tc}
            <span className={styles.current}>{clips[active]?.label}</span>
          </span>
          <div
            ref={trackRef}
            className={styles.track}
            title={labels.scrubHint}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (drag.current.active = false)}
            onDragStart={(e) => e.preventDefault()}
            // Pointer taps scrub instead of jumping; keyboard activation (detail 0) follows the link.
            onClickCapture={(e) => {
              if (e.detail > 0) e.preventDefault();
            }}
          >
            {clips.map((clip, i) => (
              <a
                key={clip.id}
                href={`#${clip.id}`}
                data-sec={clip.id}
                draggable={false}
                className={styles.clip}
                style={{ flexGrow: widths[i] }}
                aria-current={i === active ? "location" : undefined}
              >
                <span className={styles.clipLabel}>{clip.label}</span>
              </a>
            ))}
            <span ref={headRef} className={styles.playhead} aria-hidden="true" />
          </div>
        </nav>
        <a href="#contact" className={`btn btn-primary ${styles.contact}`}>
          {labels.contact}
        </a>
      </div>
    </div>
  );
}
