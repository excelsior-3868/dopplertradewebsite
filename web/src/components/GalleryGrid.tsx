"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import Img from "@/components/Img";

export type Photo = { url: string; alt: string; caption?: string | null };

export default function GalleryGrid({ locale, photos }: { locale: Locale; photos: Photo[] }) {
  const d = t(locale).gallery;
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => { setOpen(null); opener.current?.focus(); }, []);
  const step = useCallback((n: number) => setOpen((i) => (i === null ? i : (i + n + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
        {photos.map((p, i) => (
          <button key={i} className="gimg" onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }} aria-label={p.caption || p.alt}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Img className="photo" src={p.url} alt={p.alt} widths={[384, 640, 1080]} sizes="(max-width:720px) 100vw, 400px" style={{ height: 260 }} />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={photos[open].caption || photos[open].alt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <Img src={photos[open].url} alt={photos[open].alt} widths={[1080, 1920]} sizes="100vw" priority />
          {photos[open].caption && <p style={{ color: "#fff" }}>{photos[open].caption}</p>}
          <div className="row2">
            <button className="btnw" onClick={() => step(-1)}>{d.prev}</button>
            <button className="btnw" onClick={() => step(1)}>{d.next}</button>
            <button className="btn" ref={closeRef} onClick={close}>{d.close}</button>
          </div>
        </div>
      )}
    </>
  );
}
