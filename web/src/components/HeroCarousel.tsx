"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = { url: string; alt: string };

const INTERVAL = 5000;

export default function HeroCarousel({ slides, labels }: { slides: Slide[]; labels: { prev: string; next: string; pause: string; play: string; region: string; slide: string } }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const touchX = useRef<number | null>(null);
  const idx = useRef(0);
  const decoded = useRef<Map<string, Promise<void>>>(new Map());
  const busy = useRef(false);
  const n = slides.length;

  // Fetch and decode every photo up front, so a fade never starts on an image that is still loading.
  useEffect(() => {
    slides.forEach((sl) => {
      if (decoded.current.has(sl.url)) return;
      const im = new Image();
      im.src = sl.url;
      decoded.current.set(sl.url, (im.decode ? im.decode() : Promise.resolve()).catch(() => undefined));
    });
  }, [slides]);

  useEffect(() => { idx.current = i; }, [i]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Move to another slide only once its image is ready (waits at most 6 seconds).
  const show = useCallback(async (target: number) => {
    if (busy.current || n < 1) return;
    const next = ((target % n) + n) % n;
    if (next === idx.current) return;
    busy.current = true;
    const ready = decoded.current.get(slides[next].url);
    if (ready) await Promise.race([ready, new Promise((r) => window.setTimeout(r, 6000))]);
    setI(next);
    busy.current = false;
  }, [n, slides]);
  const go = useCallback((d: number) => { void show(idx.current + d); }, [show]);

  useEffect(() => {
    if (!playing || hover || focus || n < 2) return;
    const id = window.setInterval(() => { void show(idx.current + 1); }, INTERVAL);
    return () => window.clearInterval(id);
  }, [playing, hover, focus, n, i, show]);

  if (!n) return null;

  return (
    <div
      className="hc"
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocus(false); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="hc-stage" aria-live={playing && !hover && !focus ? "off" : "polite"}>
        {slides.map((s, k) => (
          <div key={s.url} className={`hc-slide${k === i ? " on" : ""}`} role="group" aria-roledescription="slide" aria-label={`${labels.slide} ${k + 1} / ${n}`} aria-hidden={k !== i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.url} alt={s.alt} loading="eager" decoding="async" fetchPriority={k === 0 ? "high" : "auto"} />
          </div>
        ))}
      </div>
      {n > 1 && (
        <>
          <button className="hc-arrow prev" type="button" onClick={() => go(-1)} aria-label={labels.prev}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="hc-arrow next" type="button" onClick={() => go(1)} aria-label={labels.next}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="hc-bar">
            <button className="hc-play" type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? labels.pause : labels.play}>
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <div className="hc-dots">
              {slides.map((_, k) => (
                <button key={k} type="button" className={`hc-dot${k === i ? " on" : ""}`} onClick={() => { void show(k); }} aria-label={`${labels.slide} ${k + 1}`} aria-current={k === i ? "true" : undefined} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
