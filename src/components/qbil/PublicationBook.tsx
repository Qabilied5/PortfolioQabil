"use client";

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { gsap } from "@/lib/gsap";
import type { Publication } from "@/data/publications";
import Book3D from "./flipbook/Book3D";
import type { BookMeta } from "./flipbook/cover";
import { preloadPdf } from "./flipbook/pdf";
import { FLIPBOOK_CSS } from "./flipbook/styles";

/* Viewer (GSAP + StPageFlip + PDF.js) baru dimuat saat dibutuhkan. */
const loadViewer = () => import("./flipbook/FlipbookViewer");
const FlipbookViewer = lazy(loadViewer);

const REST = { rotationY: 24, rotationX: -6 };

/**
 * Buku 3D di section Publikasi. Klik: buku terbang ke tengah layar lalu terbuka
 * sebagai flipbook interaktif dari PDF.
 */
export default function PublicationBook({ pub }: { pub: Publication }) {
  const fb = pub.flipbook;
  const meta = useMemo<BookMeta>(
    () => ({
      title: pub.title,
      authors: pub.authors.map((a) => a.name),
      owner: pub.authors.find((a) => a.me)?.name ?? pub.authors[0]?.name ?? "",
      venue: pub.venue,
      issue: pub.issue,
      year: pub.year,
      license: pub.license,
    }),
    [pub],
  );

  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  /* Pose saat diklik: state (bukan ref) karena dibaca saat render. */
  const [pose, setPose] = useState(() => ({ ...REST }));
  const warmed = useRef(false);
  const quick = useRef<{ ry: (v: number) => unknown; rx: (v: number) => unknown } | null>(null);

  /* Pose awal + efek miring mengikuti kursor (hanya GSAP yang menyentuh transform buku ini). */
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    gsap.set(el, { rotationY: REST.rotationY, rotationX: REST.rotationX });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    quick.current = {
      ry: gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" }),
      rx: gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" }),
    };
    return () => {
      gsap.killTweensOf(el);
      quick.current = null;
    };
  }, []);

  /* Pemanasan saat hover/fokus/sentuh: kode viewer, pustaka page-flip, dan PDF diunduh lebih dulu. */
  const warm = useCallback(() => {
    if (warmed.current || !fb) return;
    warmed.current = true;
    void loadViewer();
    void import("page-flip").catch(() => undefined);
    preloadPdf(fb.src);
  }, [fb]);

  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const q = quick.current;
    const btn = btnRef.current;
    if (open || !q || !btn || e.pointerType !== "mouse") return;
    const r = btn.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    q.ry(REST.rotationY + nx * 12);
    q.rx(REST.rotationX - ny * 8);
  };
  const onLeave = () => {
    quick.current?.ry(REST.rotationY);
    quick.current?.rx(REST.rotationX);
  };

  const openBook = () => {
    if (open || !fb) return;
    const el = tiltRef.current;
    if (el) {
      setPose({
        rotationY: Number(gsap.getProperty(el, "rotationY")) || 0,
        rotationX: Number(gsap.getProperty(el, "rotationX")) || 0,
      });
    }
    setOpen(true);
  };

  const getOrigin = useCallback(() => btnRef.current?.getBoundingClientRect() ?? null, []);
  /* Tombol buku disembunyikan saat viewer terbuka (fokusnya hilang), jadi fokus dikembalikan di sini. */
  const onClosed = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => btnRef.current?.focus({ preventScroll: true }));
  }, []);

  if (!fb) return null;

  return (
    <div className="pub-book">
      <style dangerouslySetInnerHTML={{ __html: FLIPBOOK_CSS }} />
      <button
        ref={btnRef}
        type="button"
        className="bk"
        data-open={open}
        style={{ "--ratio": fb.ratio } as CSSProperties}
        aria-label={`Buka sebagai buku: ${pub.title}`}
        aria-haspopup="dialog"
        onClick={openBook}
        onPointerEnter={warm}
        onFocus={warm}
        onTouchStart={warm}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <Book3D meta={meta} tiltRef={tiltRef} tilted />
        <span className="bk-ground" aria-hidden="true" />
      </button>
      <button type="button" className="bk-cap" onClick={openBook} onPointerEnter={warm} onFocus={warm}>
        Baca sebagai buku
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>

      {open ? (
        <Suspense fallback={null}>
          <FlipbookViewer src={fb.src} ratio={fb.ratio} meta={meta} getOrigin={getOrigin} pose={pose} onClosed={onClosed} />
        </Suspense>
      ) : null}
    </div>
  );
}