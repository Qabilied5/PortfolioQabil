"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import Book3D from "./Book3D";
import { backMarkup, colophonMarkup, coverMarkup, type BookMeta } from "./cover";
import { loadPdf, pickRenderWidth, renderPageImage } from "./pdf";

/**
 * Pembagian tugas (supaya GSAP dan StPageFlip tidak saling mengganggu):
 *  - StPageFlip memiliki SELURUH isi `.fb-host` (halaman, bayangan, drag, klik). Elemen ini dibuat
 *    lewat DOM biasa, bukan React, dan tidak pernah disentuh GSAP.
 *  - GSAP hanya menganimasikan pembungkus di LUAR StPageFlip: backdrop, bar kontrol, "buku terbang"
 *    (transisi buka/tutup) dan `.fb-shift` (translateX saja, untuk menengahkan sampul).
 *  - Tidak ada scale/rotate pada leluhur StPageFlip: itu merusak koordinat drag-nya. Zoom dilakukan
 *    dengan mengubah ukuran layout `.fb-book`, lalu `update()`.
 */

/* Subset API StPageFlip yang dipakai. Dibuat lokal supaya tidak bergantung pada bentuk tipe paketnya. */
interface FlipApi {
  loadFromHTML(items: HTMLElement[]): void;
  flipNext(corner?: "top" | "bottom"): void;
  flipPrev(corner?: "top" | "bottom"): void;
  flip(page: number, corner?: "top" | "bottom"): void;
  turnToPage(page: number): void;
  getCurrentPageIndex(): number;
  update?(): void;
  on(event: string, cb: (e: { data: unknown }) => void): unknown;
  destroy(): void;
}
type FlipCtor = new (el: HTMLElement, settings: Record<string, unknown>) => FlipApi;

export interface FlipbookViewerProps {
  src: string;
  /** Lebar / tinggi satu halaman (mis. 612/792). */
  ratio: number;
  meta: BookMeta;
  /** Posisi buku tertutup di section (untuk animasi terbang masuk/keluar). */
  getOrigin: () => DOMRect | null;
  /** Sudut buku di section saat diklik, supaya animasi mulai dari pose yang sama. */
  pose: { rotationY: number; rotationX: number };
  onClosed: () => void;
}

const MIN_PAGE_W = 340; // StPageFlip: dua halaman bila lebar buku >= 2 x ini
const LANDSCAPE_MIN = MIN_PAGE_W * 2;
const ZOOM_STEPS = [1, 1.25, 1.5, 2, 2.5];
const FLIP_MS = 950;
const SECTION_PERSPECTIVE = 1100;
const FLIGHT_PERSPECTIVE = 2800;

interface Layout {
  bookW: number;
  landscape: boolean;
  maxZoom: number;
  z: number;
  padTop: number;
  padBottom: number;
  padX: number;
}

/**
 * Ukuran buku dihitung di sini (bukan oleh StPageFlip). Mode ditentukan oleh lebar buku:
 * >= LANDSCAPE_MIN berarti dua halaman, selain itu satu halaman. Pada mode satu halaman, zoom dibatasi
 * agar lebar buku tidak melewati LANDSCAPE_MIN (kalau lewat, StPageFlip berpindah ke dua halaman).
 */
function computeLayout(stageW: number, stageH: number, ratio: number, zoom: number): Layout {
  const compact = stageW < 640;
  const padX = compact ? 14 : 48;
  const padTop = compact ? 64 : 78;
  const padBottom = compact ? 88 : 98;
  const availW = Math.max(120, stageW - padX * 2);
  const availH = Math.max(160, stageH - padTop - padBottom);
  const spread = Math.min(availW, availH * 2 * ratio);
  const landscape = spread >= LANDSCAPE_MIN;
  const base = landscape ? spread : Math.min(availW, availH * ratio);
  const maxZoom = landscape ? ZOOM_STEPS[ZOOM_STEPS.length - 1] : Math.min(ZOOM_STEPS[ZOOM_STEPS.length - 1], (LANDSCAPE_MIN - 1) / base);
  const z = Math.max(1, Math.min(zoom, maxZoom));
  return { bookW: Math.floor(base * z), landscape, maxZoom, z, padTop, padBottom, padX };
}

/** Pergeseran horizontal supaya sampul depan / belakang (yang tampil sendirian) berada di tengah. */
function shiftFor(index: number, total: number, L: Layout): number {
  if (!L.landscape || total === 0) return 0;
  if (index <= 0) return -L.bookW / 4;
  if (index >= total - 1) return L.bookW / 4;
  return 0;
}

function pageLabel(i: number, count: number, pdfPages: number, landscape: boolean): string {
  if (count === 0) return "";
  if (i <= 0) return "Sampul";
  if (i >= count - 1) return "Sampul belakang";
  if (i > pdfPages) return "Penutup";
  const b = Math.min(landscape ? i + 1 : i, pdfPages);
  return b > i ? `Hal. ${i}\u2013${b} / ${pdfPages}` : `Hal. ${i} / ${pdfPages}`;
}

interface Pages {
  els: HTMLElement[];
  ins: HTMLElement[];
  imgs: (HTMLImageElement | null)[];
}

/** Urutan halaman: sampul, halaman PDF 1..n, (halaman penutup bila n ganjil), sampul belakang. Total selalu genap. */
function makePages(pdfPages: number, meta: BookMeta): Pages {
  const els: HTMLElement[] = [];
  const ins: HTMLElement[] = [];
  const imgs: (HTMLImageElement | null)[] = [];
  const add = (o: { hard?: boolean; html?: string; pdf?: number }) => {
    const idx = els.length;
    const page = document.createElement("div");
    page.className = o.hard ? "fb-page" : idx % 2 === 1 ? "fb-page is-left" : "fb-page is-right";
    if (o.hard) page.dataset.density = "hard";
    const inner = document.createElement("div");
    inner.className = "fb-in";
    let img: HTMLImageElement | null = null;
    if (o.pdf) {
      inner.classList.add("is-loading");
      img = document.createElement("img");
      img.alt = `Halaman ${o.pdf} dari ${pdfPages}`;
      img.decoding = "async";
      img.draggable = false;
      inner.appendChild(img);
    } else if (o.html) {
      inner.innerHTML = o.html;
    }
    page.appendChild(inner);
    els.push(page);
    ins.push(inner);
    imgs.push(img);
  };
  add({ hard: true, html: coverMarkup(meta) });
  for (let n = 1; n <= pdfPages; n++) add({ pdf: n });
  if (pdfPages % 2 === 1) add({ html: colophonMarkup(meta) });
  add({ hard: true, html: backMarkup(meta) });
  return { els, ins, imgs };
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function FlipbookViewer({ src, ratio, meta, getOrigin, pose, onClosed }: FlipbookViewerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shiftRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const flightRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [stage, setStage] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [zoom, setZoom] = useState(1);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [pdfPages, setPdfPages] = useState(0);
  const [phase, setPhase] = useState<"intro" | "open" | "closing">("intro");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [slow, setSlow] = useState(false);
  const [fs, setFs] = useState(false);
  const [dragging, setDragging] = useState(false);

  const layout = useMemo(() => computeLayout(stage.w, stage.h, ratio, zoom), [stage.w, stage.h, ratio, zoom]);

  /* Nilai terbaru untuk kode imperatif (efek, event StPageFlip, timeline GSAP). */
  const layoutRef = useRef(layout);
  const propsRef = useRef({ src, ratio, meta, getOrigin, pose, onClosed });
  const pfRef = useRef<FlipApi | null>(null);
  const phaseRef = useRef<"intro" | "open" | "closing">("intro");
  const indexRef = useRef(0);
  const countRef = useRef(0);
  const lastShift = useRef<number>(Number.NaN);
  const lastNav = useRef(0);
  const closeRef = useRef<(() => void) | null>(null);
  const upgradeRef = useRef<((cssPageW: number) => void) | null>(null);
  const dragRef = useRef<{ x: number; y: number; l: number; t: number; moved: boolean } | null>(null);

  useLayoutEffect(() => {
    layoutRef.current = layout;
    propsRef.current = { src, ratio, meta, getOrigin, pose, onClosed };
  });

  const moveShift = useCallback((i: number, animate: boolean) => {
    const el = shiftRef.current;
    if (!el) return;
    const x = shiftFor(i, countRef.current, layoutRef.current);
    if (lastShift.current === x) return;
    lastShift.current = x;
    if (animate) gsap.to(el, { x, duration: 0.85, ease: "power2.inOut", overwrite: "auto" });
    else gsap.set(el, { x });
  }, []);

  /* ---------- navigasi ---------- */
  const go = useCallback(
    (dir: 1 | -1) => {
      const pf = pfRef.current;
      if (!pf || phaseRef.current !== "open") return;
      const now = performance.now();
      if (now - lastNav.current < 280) return;
      const L = layoutRef.current;
      const i = indexRef.current;
      const last = countRef.current - 1;
      const step = L.landscape ? (dir === 1 ? (i === 0 ? 1 : 2) : i === 1 ? 1 : 2) : 1;
      const target = Math.min(last, Math.max(0, i + dir * step));
      if (target === i) return;
      lastNav.current = now;
      moveShift(target, true); // geser berbarengan dengan animasi flip, bukan setelahnya
      if (dir === 1) pf.flipNext("top");
      else pf.flipPrev("top");
    },
    [moveShift],
  );

  const goTo = useCallback(
    (target: number) => {
      const pf = pfRef.current;
      if (!pf || phaseRef.current !== "open" || target === indexRef.current) return;
      lastNav.current = performance.now();
      moveShift(target, true);
      pf.flip(target, "top");
    },
    [moveShift],
  );

  const zoomBy = useCallback((dir: 1 | -1) => {
    setZoom((z) => {
      const max = layoutRef.current.maxZoom;
      const steps = ZOOM_STEPS.filter((s) => s <= max + 1e-6);
      const cur = Math.min(z, max);
      if (dir === 1) return steps.find((s) => s > cur + 1e-6) ?? cur;
      return [...steps].reverse().find((s) => s < cur - 1e-6) ?? 1;
    });
  }, []);

  const toggleFs = useCallback(() => {
    const el = overlayRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen?.();
    else void el.requestFullscreen?.({ navigationUI: "hide" })?.catch(() => undefined);
  }, []);

  const canFs = typeof document !== "undefined" && !!document.fullscreenEnabled;

  /* ---------- kunci scroll halaman, fokus, ukuran layar, fullscreen ---------- */
  useEffect(() => {
    const html = document.documentElement;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    const prevOverflow = html.style.overflow;
    const prevPad = html.style.paddingRight;
    const sw = window.innerWidth - html.clientWidth;
    lenis?.stop();
    html.style.overflow = "hidden";
    if (sw > 0) html.style.paddingRight = `${sw}px`;
    const prevFocus = document.activeElement as HTMLElement | null;
    overlayRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prevOverflow;
      html.style.paddingRight = prevPad;
      lenis?.start();
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setStage((s) => (s.w === el.clientWidth && s.h === el.clientHeight ? s : { w: el.clientWidth, h: el.clientHeight }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onFs = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  /* Ukuran buku berubah (zoom / resize): beri tahu StPageFlip, jaga posisi sampul, tengahkan scroll. */
  useLayoutEffect(() => {
    pfRef.current?.update?.();
    if (phaseRef.current !== "intro") {
      lastShift.current = Number.NaN;
      moveShift(indexRef.current, false);
    }
    const s = stageRef.current;
    if (s) {
      s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
      s.scrollTop = layout.z > 1 ? (s.scrollHeight - s.clientHeight) / 2 : 0;
    }
  }, [layout.bookW, layout.landscape, layout.z, moveShift]);

  /* Zoom besar butuh gambar lebih tajam: render ulang halaman di latar belakang bila perlu. */
  useEffect(() => {
    upgradeRef.current?.(layout.landscape ? layout.bookW / 2 : layout.bookW);
  }, [layout.bookW, layout.landscape]);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.fullscreenElement) return; // Esc dipakai browser untuk keluar fullscreen
        e.preventDefault();
        closeRef.current?.();
        return;
      }
      if (e.key === "Tab") {
        const root = overlayRef.current;
        if (!root) return;
        const items = Array.from(root.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]")).filter((n) => n.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === root)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (phaseRef.current !== "open") return;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          go(1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          go(-1);
          break;
        case "Home":
          e.preventDefault();
          goTo(0);
          break;
        case "End":
          e.preventDefault();
          goTo(countRef.current - 1);
          break;
        case "+":
        case "=":
          zoomBy(1);
          break;
        case "-":
        case "_":
          zoomBy(-1);
          break;
        case "0":
          setZoom(1);
          break;
        case "f":
        case "F":
          toggleFs();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, goTo, zoomBy, toggleFs]);

  /* ---------- koreografi: buka, boot StPageFlip + PDF, tutup ---------- */
  useEffect(() => {
    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const shift = shiftRef.current;
    const book = bookRef.current;
    const flight = flightRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    if (!overlay || !backdrop || !shift || !book || !flight || !top || !bottom) return;

    let dead = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const P = propsRef.current;
    let pf: FlipApi | null = null;
    let host: HTMLDivElement | null = null;
    let renderW = 0;
    let onFlipOnce: ((i: number) => void) | null = null;
    let wantClose = false;

    phaseRef.current = "intro";
    setPhase("intro");
    lastShift.current = Number.NaN;

    /* Promise yang selesai saat tween selesai. (Jangan `await` tween/timeline GSAP langsung: thenable.) */
    const tween = (t: gsap.TweenTarget, vars: gsap.TweenVars) =>
      new Promise<void>((resolve) => {
        gsap.to(t, { ...vars, onComplete: () => resolve() });
      });
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const frames = (n: number) =>
      new Promise<void>((res) => {
        const step = (k: number) => (k <= 0 ? res() : requestAnimationFrame(() => step(k - 1)));
        step(n);
      });

    /* Posisi & ukuran sampul saat buku tertutup, di koordinat layar. Pusat sampul = pusat `.fb-book` tanpa pergeseran. */
    const coverGeo = () => {
      const r = book.getBoundingClientRect();
      const sx = Number(gsap.getProperty(shift, "x")) || 0;
      const L = layoutRef.current;
      return { cx: r.left - sx + r.width / 2, cy: r.top + r.height / 2, w: L.landscape ? r.width / 2 : r.width, h: r.height };
    };
    const setFlightSize = (w: number) => {
      flight.style.setProperty("--bw", `${w}px`);
      flight.style.setProperty("--ratio", String(P.ratio));
    };

    /* ----- boot: pustaka + PDF + StPageFlip; selesai saat spread pertama tergambar ----- */
    const boot = (async () => {
      const [mod, doc] = await Promise.all([import("page-flip"), loadPdf(P.src)]);
      if (dead) return;
      const m = mod as unknown as { PageFlip?: FlipCtor; default?: { PageFlip?: FlipCtor } };
      const Ctor = m.PageFlip ?? m.default?.PageFlip;
      if (!Ctor) throw new Error("page-flip tidak ditemukan");

      const pages = makePages(doc.pageCount, P.meta);
      host = document.createElement("div");
      host.className = "fb-host";
      book.appendChild(host); // host dibuat sendiri: destroy() StPageFlip boleh menghapusnya tanpa mengganggu React

      const inst = new Ctor(host, {
        width: 480,
        height: Math.round(480 / P.ratio),
        size: "stretch",
        minWidth: MIN_PAGE_W,
        maxWidth: 3000,
        minHeight: 100,
        maxHeight: 6000,
        showCover: true,
        usePortrait: true,
        startPage: 0,
        flippingTime: reduce ? 1 : FLIP_MS,
        maxShadowOpacity: 0.5,
        drawShadow: true,
        autoSize: true,
        mobileScrollSupport: true,
        swipeDistance: 24,
        clickEventForward: true,
        useMouseEvents: true,
        showPageCorners: true,
        disableFlipByClick: false,
      });
      inst.loadFromHTML(pages.els);
      inst.on("flip", (e) => {
        const i = Number(e.data);
        if (Number.isNaN(i)) return;
        indexRef.current = i;
        setIndex(i);
        moveShift(i, true); // flip lewat drag/klik di buku: geser setelah flip selesai
        onFlipOnce?.(i);
      });
      pf = inst;
      pfRef.current = inst;
      countRef.current = pages.els.length;
      setCount(pages.els.length);
      setPdfPages(doc.pageCount);

      const L = layoutRef.current;
      renderW = pickRenderWidth(L.landscape ? L.bookW / 2 : L.bookW);

      const paint = async (n: number, width: number) => {
        const url = await renderPageImage(P.src, doc, n, width);
        if (dead) return;
        const img = pages.imgs[n];
        const inner = pages.ins[n];
        if (!img || !inner) return;
        const mark = () => {
          inner.classList.remove("is-loading");
          inner.classList.add("is-ready");
        };
        img.onload = mark;
        img.src = url;
        if (img.complete && img.naturalWidth) mark();
      };

      upgradeRef.current = (cssPageW: number) => {
        const w = pickRenderWidth(cssPageW);
        if (w <= renderW) return;
        renderW = w;
        void (async () => {
          const start = Math.max(1, Math.min(indexRef.current, doc.pageCount));
          for (let k = 0; k < doc.pageCount; k++) {
            if (dead || renderW !== w) return;
            await paint(((start - 1 + k) % doc.pageCount) + 1, w).catch(() => undefined);
            await wait(0);
          }
        })();
      };

      const first = [1, 2].filter((n) => n <= doc.pageCount);
      await Promise.all(first.map((n) => paint(n, renderW)));
      if (dead) return;
      void (async () => {
        for (let n = 3; n <= doc.pageCount; n++) {
          if (dead) return;
          await paint(n, renderW).catch(() => undefined);
          await wait(0); // beri napas ke main thread di antara halaman
        }
      })();
    })();

    /* ----- tutup: kembali ke sampul, lalu buku terbang pulang ke section ----- */
    let closing = false;
    const closeSeq = async () => {
      if (closing) return;
      if (phaseRef.current === "intro") {
        wantClose = true;
        return;
      }
      closing = true;
      phaseRef.current = "closing";
      setPhase("closing");
      gsap.to([top, bottom], { opacity: 0, duration: 0.35, ease: "power2.in" });

      if (layoutRef.current.z > 1) {
        setZoom(1);
        await frames(3);
      }
      if (dead) return;

      const cur = pf?.getCurrentPageIndex() ?? indexRef.current;
      if (pf && cur !== 0) {
        moveShift(0, true);
        await new Promise<void>((resolve) => {
          const t = setTimeout(resolve, FLIP_MS + 700);
          onFlipOnce = (i) => {
            if (i === 0) {
              clearTimeout(t);
              resolve();
            }
          };
          pf?.flip(0, "top");
        });
        onFlipOnce = null;
      }
      if (dead) return;

      const g = coverGeo();
      setFlightSize(g.w);
      /* Buku terbang menimpa sampul flipbook (tampak identik), lalu sampul asli disembunyikan. */
      gsap.set(flight, { x: g.cx - g.w / 2, y: g.cy - g.h / 2, scale: 1, rotationY: 0, rotationX: 0, transformPerspective: FLIGHT_PERSPECTIVE, opacity: 1 });
      gsap.set(shift, { opacity: 0 });

      const o = P.getOrigin();
      if (!o || reduce) {
        await tween([flight, backdrop], { opacity: 0, duration: reduce ? 0.01 : 0.4, ease: "power1.out" });
      } else {
        gsap.to(backdrop, { opacity: 0, duration: 0.8, delay: 0.2, ease: "power2.inOut" });
        await tween(flight, {
          x: o.left + o.width / 2 - g.w / 2,
          y: o.top + o.height / 2 - g.h / 2,
          scale: o.width / g.w,
          rotationY: P.pose.rotationY,
          rotationX: P.pose.rotationX,
          transformPerspective: SECTION_PERSPECTIVE,
          duration: 1,
          ease: "power3.inOut",
        });
      }
      if (dead) return;
      P.onClosed();
    };
    closeRef.current = () => void closeSeq();

    /* ----- buka ----- */
    const run = async () => {
      const L0 = layoutRef.current;
      const closedX = L0.landscape ? -L0.bookW / 4 : 0;
      lastShift.current = closedX;
      gsap.set(shift, { x: closedX, opacity: 0 });
      gsap.set(backdrop, { opacity: 0 });
      gsap.set(top, { opacity: 0, y: -14 });
      gsap.set(bottom, { opacity: 0, y: 14 });

      const g = coverGeo();
      setFlightSize(g.w);
      const o = P.getOrigin();
      const fly = !reduce && !!o;

      let ok = true;
      const bootDone = boot.then(
        () => true,
        (err: unknown) => {
          console.error("[Flipbook]", err);
          ok = false;
          return false;
        },
      );
      const slowTimer = setTimeout(() => {
        if (!dead) setSlow(true);
      }, 700);

      if (fly && o) {
        gsap.set(flight, {
          opacity: 1,
          x: o.left + o.width / 2 - g.w / 2,
          y: o.top + o.height / 2 - g.h / 2,
          scale: o.width / g.w,
          rotationY: P.pose.rotationY,
          rotationX: P.pose.rotationX,
          transformPerspective: SECTION_PERSPECTIVE,
        });
        gsap.to(backdrop, { opacity: 1, duration: 0.7, ease: "power2.out" });
        await tween(flight, {
          x: g.cx - g.w / 2,
          y: g.cy - g.h / 2,
          scale: 1,
          rotationY: 0,
          rotationX: 0,
          transformPerspective: FLIGHT_PERSPECTIVE,
          duration: 1.2,
          ease: "power3.inOut",
        });
      } else {
        gsap.set(flight, { opacity: 0 });
        gsap.to(backdrop, { opacity: 1, duration: reduce ? 0.01 : 0.4, ease: "power1.out" });
      }
      if (dead) return;

      await bootDone;
      clearTimeout(slowTimer);
      setSlow(false);
      if (dead) return;

      if (!ok) {
        setStatus("error");
        phaseRef.current = "open";
        setPhase("open");
        gsap.to(top, { opacity: 1, y: 0, duration: 0.5 });
        return;
      }
      setStatus("ready");

      gsap.set(shift, { opacity: 1 });
      gsap.to([top, bottom], { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: fly ? 0.25 : 0 });
      if (fly) {
        gsap.to(flight, { opacity: 0, duration: 0.3, ease: "power1.out" });
        moveShift(1, true); // sampul bergeser ke tengah sambil terbuka
        pf?.flipNext("top"); // sampul keras terbuka dengan animasi flip StPageFlip
        await wait(FLIP_MS + 250);
      } else {
        pf?.turnToPage(1);
        indexRef.current = 1;
        setIndex(1);
        moveShift(1, false);
        await wait(60);
      }
      if (dead) return;

      const cur = pf?.getCurrentPageIndex() ?? indexRef.current; // sinkron bila event 'flip' tak terkirim
      indexRef.current = cur;
      setIndex(cur);
      moveShift(cur, false);
      phaseRef.current = "open";
      setPhase("open");
      closeBtnRef.current?.focus({ preventScroll: true });
      if (wantClose) void closeSeq();
    };
    void run();

    return () => {
      dead = true;
      gsap.killTweensOf([backdrop, shift, flight, top, bottom]);
      try {
        pf?.destroy();
      } catch {
        /* sudah dibersihkan */
      }
      host?.remove();
      pfRef.current = null;
      closeRef.current = null;
      upgradeRef.current = null;
    };
    // Sekali saat mount; nilai terbaru dibaca lewat ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- geser (pan) dengan mouse saat di-zoom ---------- */
  const onStageDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = stageRef.current;
    if (!s || layout.z <= 1 || e.pointerType !== "mouse" || e.button !== 0) return;
    dragRef.current = { x: e.clientX, y: e.clientY, l: s.scrollLeft, t: s.scrollTop, moved: false };
    s.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onStageMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    const s = stageRef.current;
    if (!d || !s) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
    s.scrollLeft = d.l - dx;
    s.scrollTop = d.t - dy;
  };
  const onStageUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    try {
      stageRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      /* sudah dilepas */
    }
    setDragging(false);
    window.setTimeout(() => {
      dragRef.current = null;
    }, 0);
  };
  const onStageClick = (e: ReactPointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || layout.z > 1 || dragRef.current?.moved) return;
    closeRef.current?.();
  };

  const interactive = phase === "open";
  const last = Math.max(0, count - 1);
  const label = pageLabel(index, count, pdfPages, layout.landscape);
  const zoomPct = `${Math.round(layout.z * 100)}%`;
  const stageStyle: CSSProperties = { paddingTop: layout.padTop, paddingBottom: layout.padBottom, paddingLeft: layout.padX, paddingRight: layout.padX };

  return createPortal(
    <div
      ref={overlayRef}
      className={layout.landscape ? "fb" : "fb is-portrait"}
      role="dialog"
      aria-modal="true"
      aria-label={`Baca: ${meta.title}`}
      tabIndex={-1}
      data-lenis-prevent
    >
      <div ref={backdropRef} className="fb-backdrop" />

      <div
        ref={stageRef}
        className={dragging ? "fb-stage is-dragging" : "fb-stage"}
        data-pan={layout.z > 1}
        style={stageStyle}
        onPointerDown={onStageDown}
        onPointerMove={onStageMove}
        onPointerUp={onStageUp}
        onPointerCancel={onStageUp}
        onClick={onStageClick}
      >
        <div ref={shiftRef} className="fb-shift">
          {/* Dibiarkan kosong oleh React: StPageFlip menaruh host-nya di sini. */}
          <div ref={bookRef} className="fb-book" data-lock={!interactive || layout.z > 1} style={{ width: layout.bookW, aspectRatio: layout.landscape ? 2 * ratio : ratio }} />
        </div>
      </div>

      <div ref={flightRef} className="fb-flight" aria-hidden="true" style={{ "--ratio": ratio } as CSSProperties}>
        <Book3D meta={meta} />
      </div>

      <div ref={topRef} className="fb-top">
        <div className="fb-title">
          <b>{meta.title}</b>
          <span>
            {meta.venue} &middot; {meta.issue} &middot; {meta.year}
          </span>
        </div>
        <div className="fb-group" role="toolbar" aria-label="Kontrol tampilan">
          <button type="button" className="fb-btn" onClick={() => zoomBy(-1)} disabled={!interactive || layout.z <= 1} aria-label="Perkecil">
            <Icon d="M5 12h14" />
          </button>
          <button type="button" className="fb-btn fb-zoom" onClick={() => setZoom(1)} disabled={!interactive || layout.z <= 1} aria-label={`Zoom ${zoomPct}. Klik untuk mengembalikan ke 100%`}>
            {zoomPct}
          </button>
          <button type="button" className="fb-btn" onClick={() => zoomBy(1)} disabled={!interactive || layout.z >= layout.maxZoom - 1e-6} aria-label="Perbesar">
            <Icon d="M12 5v14M5 12h14" />
          </button>
          {canFs ? (
            <>
              <span className="fb-sep" aria-hidden="true" />
              <button type="button" className="fb-btn" onClick={toggleFs} aria-label={fs ? "Keluar dari layar penuh" : "Layar penuh"} aria-pressed={fs}>
                <Icon d={fs ? "M9 3v3a2 2 0 0 1-2 2H4M15 3v3a2 2 0 0 0 2 2h3M9 21v-3a2 2 0 0 0-2-2H4M15 21v-3a2 2 0 0 1 2-2h3" : "M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"} />
              </button>
            </>
          ) : null}
          <span className="fb-sep" aria-hidden="true" />
          <button ref={closeBtnRef} type="button" className="fb-btn" onClick={() => closeRef.current?.()} aria-label="Tutup">
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
        </div>
      </div>

      <div ref={bottomRef} className="fb-bottom">
        <div className="fb-nav" role="group" aria-label="Navigasi halaman">
          <button type="button" className="fb-btn" onClick={() => go(-1)} disabled={!interactive || index <= 0} aria-label="Halaman sebelumnya">
            <Icon d="M15 6l-6 6 6 6" />
          </button>
          <span className="fb-label" aria-live="polite">
            {label}
          </span>
          <button type="button" className="fb-btn" onClick={() => go(1)} disabled={!interactive || index >= last} aria-label="Halaman berikutnya">
            <Icon d="M9 6l6 6-6 6" />
          </button>
        </div>
      </div>

      <div className="fb-progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${last > 0 ? index / last : 0})` }} />
      </div>

      {status === "loading" && slow ? (
        <div className="fb-status" role="status">
          <span>Memuat dokumen</span>
          <span className="fb-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      ) : null}
      {status === "error" ? (
        <div className="fb-status" role="alert">
          <span>Dokumen tidak dapat dimuat.</span>
          <a className="fb-link" href={src} target="_blank" rel="noopener noreferrer">
            Buka PDF di tab baru
          </a>
        </div>
      ) : null}
    </div>,
    document.body,
  );
}
