"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { dummyDetail, projectDetails, type ProjectDetail } from "@/data/projectDetails";

export type PopupProject = { name: string; text: string; meta: string };

type Origin = {
  card: HTMLElement;
  artH: number;
  startFont: number;
  startPad: [number, number, number, number];
  hasImg: boolean;
};

// Tuning
const EASE = "power4.inOut"; // easing of the card <-> popup morph
const OPEN_DURATION = 0.85;
const CLOSE_DURATION = 0.75;

const px = (v: string) => parseFloat(v) || 0;
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Hostname shown under a link label, e.g. "qrents.vercel.app". */
function linkHost(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Detail for a project, matched by name (case and symbols ignored). Falls back to the dummy detail. */
function findDetail(name: string): ProjectDetail {
  const key = Object.keys(projectDetails).find((k) => norm(k) === norm(name));
  return key ? projectDetails[key] : dummyDetail;
}

function lockPage() {
  window.__lenis?.stop();
  /* scrollbar halaman disembunyikan; ganti lebarnya dengan padding supaya layout tidak bergeser */
  const sw = window.innerWidth - document.documentElement.clientWidth;
  if (sw > 0) document.documentElement.style.paddingRight = `${sw}px`;
  document.documentElement.dataset.pjOpen = "1";
  if (!window.__lenis) document.documentElement.style.overflow = "hidden";
}

function unlockPage() {
  window.__lenis?.start();
  delete document.documentElement.dataset.pjOpen;
  document.documentElement.style.paddingRight = "";
  document.documentElement.style.overflow = "";
}

/** Final popup geometry for the current viewport. Leaves the panel at its natural (auto) height. */
function measure(panel: HTMLElement, art: HTMLElement) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const W = Math.min(960, vw * 0.92);
  const artH = Math.min(380, Math.max(200, vh * 0.38));
  gsap.set(panel, { width: W, height: "auto" });
  gsap.set(art, { height: artH });
  const H = Math.min(panel.offsetHeight, vh * 0.88);
  return { W, H, L: (vw - W) / 2, T: (vh - H) / 2, artH };
}

/**
 * Clicking a `.tile[data-project]` card turns that card into a detail popup:
 * the popup starts exactly on the card and grows into the centre of the screen
 * (image first, then the text), and shrinks back into the card when closed.
 * When the project has a real hero image, the card's placeholder art cross-fades
 * into it during the morph.
 */
export default function ProjectPopup({ projects }: { projects: PopupProject[] }) {
  const [active, setActive] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  const closing = useRef(false);
  const origin = useRef<Origin | null>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  const backRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* ---------- close: popup shrinks back into its card ---------- */
  const requestClose = useCallback(() => {
    const o = origin.current;
    const panel = panelRef.current;
    const art = artRef.current;
    const body = bodyRef.current;
    const more = moreRef.current;
    const back = backRef.current;
    const closeBtn = closeRef.current;
    const ghost = ghostRef.current;
    if (!o || !panel || !art || !body || !more || !back || !closeBtn || closing.current) return;
    const title = panel.querySelector<HTMLElement>(".pj-title");
    if (!title) return;

    closing.current = true;
    timeline.current?.kill();

    const done = () => {
      o.card.style.visibility = "";
      unlockPage();
      origin.current = null;
      activeRef.current = null;
      closing.current = false;
      setActive(null);
      o.card.focus({ preventScroll: true });
    };

    if (prefersReduced()) {
      done();
      return;
    }

    const rect = o.card.getBoundingClientRect();
    if (scrollRef.current) scrollRef.current.style.overflowY = "hidden";
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    gsap.to(art, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });

    const t = gsap.timeline({ defaults: { ease: EASE, duration: CLOSE_DURATION }, onComplete: done });
    t.to(closeBtn, { opacity: 0, scale: 0.6, duration: 0.2, ease: "power2.in" }, 0)
      .to(more.children, { opacity: 0, y: 16, duration: 0.2, ease: "power2.in", stagger: 0.03 }, 0)
      .to(panel, { left: rect.left, top: rect.top, width: rect.width, height: rect.height }, 0.1)
      .to(art, { height: o.artH }, 0.1)
      .to(title, { fontSize: o.startFont }, 0.1)
      .to(
        body,
        {
          paddingTop: o.startPad[0],
          paddingRight: o.startPad[1],
          paddingBottom: o.startPad[2],
          paddingLeft: o.startPad[3],
        },
        0.1,
      )
      .to(back, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, 0.3);
    // Bring the card's placeholder art back so the popup lands as the original card.
    if (ghost && !o.hasImg) t.to(ghost, { opacity: 1, duration: 0.45, ease: "power2.inOut" }, 0.1);
    timeline.current = t;
  }, []);

  /* ---------- open: card -> popup (runs right after the popup DOM exists) ---------- */
  useLayoutEffect(() => {
    if (active === null) return;
    const o = origin.current;
    const panel = panelRef.current;
    const art = artRef.current;
    const body = bodyRef.current;
    const more = moreRef.current;
    const back = backRef.current;
    const closeBtn = closeRef.current;
    const ghost = ghostRef.current;
    if (!o || !panel || !art || !body || !more || !back || !closeBtn) return;
    const title = panel.querySelector<HTMLElement>(".pj-title");
    if (!title) return;

    // Final values come from the stylesheet, then the panel is moved onto the card.
    const bs = getComputedStyle(body);
    const finalPad = {
      paddingTop: px(bs.paddingTop),
      paddingRight: px(bs.paddingRight),
      paddingBottom: px(bs.paddingBottom),
      paddingLeft: px(bs.paddingLeft),
    };
    const finalFont = px(getComputedStyle(title).fontSize);
    const g = measure(panel, art);
    const rect = o.card.getBoundingClientRect();
    const items = Array.from(more.children);

    o.card.style.visibility = "hidden";

    if (prefersReduced()) {
      gsap.set(panel, { left: g.L, top: g.T, width: g.W, height: g.H, autoAlpha: 1 });
      gsap.set(back, { opacity: 1 });
      gsap.set(closeBtn, { opacity: 1 });
      if (ghost) gsap.set(ghost, { opacity: 0 });
      if (scrollRef.current) scrollRef.current.style.overflowY = "auto";
      closeBtn.focus({ preventScroll: true });
      return;
    }

    gsap.set(panel, { left: rect.left, top: rect.top, width: rect.width, height: rect.height, autoAlpha: 1 });
    gsap.set(art, { height: o.artH });
    gsap.set(title, { fontSize: o.startFont });
    gsap.set(body, {
      paddingTop: o.startPad[0],
      paddingRight: o.startPad[1],
      paddingBottom: o.startPad[2],
      paddingLeft: o.startPad[3],
    });
    gsap.set(items, { opacity: 0, y: 28 });
    gsap.set(closeBtn, { opacity: 0, scale: 0.6 });
    gsap.set(back, { opacity: 0 });
    if (ghost) gsap.set(ghost, { opacity: o.hasImg ? 0 : 1 });
    panel.focus({ preventScroll: true });

    const t = gsap.timeline({
      defaults: { ease: EASE, duration: OPEN_DURATION },
      onComplete: () => {
        if (scrollRef.current) scrollRef.current.style.overflowY = "auto";
        closeBtn.focus({ preventScroll: true });
      },
    });
    t.to(back, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
      .to(panel, { left: g.L, top: g.T, width: g.W, height: g.H }, 0)
      .to(art, { height: g.artH }, 0)
      .to(title, { fontSize: finalFont }, 0)
      .to(body, finalPad, 0)
      .to(items, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.09 }, 0.5)
      .to(closeBtn, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2.4)" }, 0.55);
    // The card's placeholder art dissolves into the real image while the popup grows.
    if (ghost && !o.hasImg) t.to(ghost, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0.15);

    timeline.current = t;
    return () => {
      t.kill();
    };
  }, [active]);

  /* ---------- keep the popup centred while it is open ---------- */
  useEffect(() => {
    if (active === null) return;
    const onResize = () => {
      const panel = panelRef.current;
      const art = artRef.current;
      if (!panel || !art || closing.current || timeline.current?.isActive()) return;
      const g = measure(panel, art);
      gsap.set(panel, { left: g.L, top: g.T, width: g.W, height: g.H });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  /* ---------- scroll popup: hero (.pj-art) memudar & naik pelan-pelan ---------- */
  useEffect(() => {
    if (active === null) return;
    const s = scrollRef.current;
    const art = artRef.current;
    if (!s || !art) return;
    const onScroll = () => {
      if (closing.current) return;
      const h = art.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, s.scrollTop / (h * 0.9)));
      gsap.set(art, { opacity: 1 - p, y: -s.scrollTop * 0.2 });
    };
    s.addEventListener("scroll", onScroll, { passive: true });
    return () => s.removeEventListener("scroll", onScroll);
  }, [active]);

  /* ---------- open on click / Enter / Space, close on Escape ---------- */
  useEffect(() => {
    const open = (card: HTMLElement) => {
      if (activeRef.current !== null || closing.current) return;
      const i = Number(card.dataset.project);
      if (!projects[i]) return;

      const art = card.querySelector<HTMLElement>(".art");
      const title = card.querySelector<HTMLElement>("h3");
      const txt = card.querySelector<HTMLElement>(".txt");
      const cs = txt ? getComputedStyle(txt) : null;

      origin.current = {
        card,
        hasImg: !!card.querySelector(".art-img.on"),
        artH: art ? art.getBoundingClientRect().height : 200,
        startFont: title ? px(getComputedStyle(title).fontSize) : 22,
        startPad: cs
          ? [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)]
          : [20, 24, 26, 24],
      };
      activeRef.current = i;
      lockPage();
      setActive(i);
    };

    const onClick = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".tile[data-project]");
      if (card) open(card);
    };

    const onKey = (e: KeyboardEvent) => {
      if (activeRef.current !== null) {
        if (e.key === "Escape") requestClose();
        else if (e.key === "Tab") {
          e.preventDefault();
          const items = [
            closeRef.current,
            ...Array.from(document.querySelectorAll<HTMLElement>(".pj-panel .pj-link")),
          ].filter(Boolean) as HTMLElement[];
          const idx = items.indexOf(document.activeElement as HTMLElement);
          const next = e.shiftKey ? idx - 1 : idx + 1;
          items[(next + items.length) % items.length]?.focus({ preventScroll: true });
        }
        return;
      }
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = e.target as HTMLElement;
      if (target.matches(".tile[data-project]")) {
        e.preventDefault();
        open(target);
      }
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      if (origin.current) origin.current.card.style.visibility = "";
      if (activeRef.current !== null) unlockPage();
    };
  }, [projects, requestClose]);

  if (active === null) return null;
  const project = projects[active];
  if (!project) return null;

  const detail = findDetail(project.name);
  const gallery = detail.gallery ?? [];
  const tone = `s${(active % 4) + 1}`;

  return createPortal(
    <>
      <div ref={backRef} className="pj-back" onClick={requestClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="pj-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pj-title"
        tabIndex={-1}
        data-lenis-prevent
      >
        <div ref={scrollRef} className="pj-scroll" data-lenis-prevent>
        <div ref={artRef} className={`pj-art ${tone}`}>
          {detail.image ? (
            <>
              <Image
                src={detail.image}
                alt={detail.imageAlt ?? project.name}
                fill
                priority
                unoptimized
                sizes="(max-width: 960px) 92vw, 960px"
                style={{ objectFit: "cover", objectPosition: detail.imagePosition ?? "center top" }}
              />
              <div ref={ghostRef} className={`pj-ghost ${tone}`} aria-hidden="true">
                <i />
                <i />
                <i />
                <u />
              </div>
            </>
          ) : (
            <>
              <i />
              <i />
              <i />
              <u />
              <span className="pj-badge">Gambar dummy</span>
            </>
          )}
        </div>

        <div ref={bodyRef} className="pj-body">
          <h3 id="pj-title" className="pj-title">
            {project.name}
          </h3>
          <p className="pj-text">{project.text}</p>
          <p className="m">{project.meta}</p>

          <div ref={moreRef} className="pj-more">
            {(detail.subtitle || (detail.roles && detail.roles.length > 0) || (detail.links && detail.links.length > 0)) && (
              <div className="pj-head">
                {detail.subtitle && <p className="pj-sub">{detail.subtitle}</p>}
                {detail.roles && detail.roles.length > 0 && (
                  <ul className="pj-chips">
                    {detail.roles.map((r) => (
                      <li className="pj-chip" key={r}>
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
                {detail.links && detail.links.length > 0 && (
                  <ul className="pj-links">
                    {detail.links.map((l) => (
                      <li key={l.url}>
                        <a className="pj-link" href={l.url} target="_blank" rel="noopener noreferrer">
                          <span className="pj-link-txt">
                            <b>{l.label}</b>
                            <small>{linkHost(l.url)}</small>
                          </span>
                          <span className="pj-link-ico" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M7 17 17 7M8 7h9v9" />
                            </svg>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {detail.sections.map((s) => (
              <div className="pj-sec" key={s.title}>
                <h4>{s.title}</h4>
                <div className="pj-paras">
                  {(Array.isArray(s.text) ? s.text : [s.text]).map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            ))}

            {gallery.length > 0 && (
              <div className="pj-sec">
                <h4>{detail.galleryTitle ?? "Tampilan"}</h4>
                <HGallery items={gallery} />
              </div>
            )}

            {detail.stack && detail.stack.length > 0 && (
              <div className="pj-sec">
                <h4>Tech Stack</h4>
                <dl className="pj-stack">
                  {detail.stack.map((g) => (
                    <div className="pj-stack-row" key={g.group}>
                      <dt>{g.group}</dt>
                      <dd>
                        {g.items.map((it) => (
                          <span className="pj-chip" key={it}>
                            {it}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {detail.steps && detail.steps.length > 0 && (
              <div className="pj-sec">
                <h4>Proses</h4>
                <ol className="pj-steps">
                  {detail.steps.map((s, i) => (
                    <li className="pj-step" key={s.title}>
                      <b>{String(i + 1).padStart(2, "0")}</b>
                      <div>
                        <h5>{s.title}</h5>
                        <p>{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>

        </div>

        <button ref={closeRef} type="button" className="pj-x" aria-label="Tutup detail proyek" onClick={requestClose}>
          &times;
        </button>
      </div>
    </>,
    document.body,
  );
}

/* ---------- galeri: gambar bergeser mengikuti cursor + efek magnet (tanpa scroll-trigger) ---------- */
function HGallery({ items }: { items: { src: string; alt: string }[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!pin || !track) return;
    // layar sentuh / tanpa hover: geser native (lihat CSS .pj-hg-pin:not(.is-mag))
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    pin.classList.add("is-mag");

    const reduce = prefersReduced();
    const figs = Array.from(track.children) as HTMLElement[];
    const cur = figs.map(() => ({ x: 0, y: 0, s: 1 }));
    const RADIUS = 340; // jarak (px) di mana gambar mulai "tertarik" ke cursor
    let dist = 0; // jarak geser horizontal total
    let x = 0; // posisi track sekarang
    let tx = 0; // posisi track yang dituju
    let px = 0;
    let py = 0;
    let inside = false;
    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      x += (tx - x) * (reduce ? 1 : 1 - Math.exp(-dt * 7));
      track.style.transform = `translate3d(${x}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${dist > 0 ? Math.min(1, Math.max(0, -x / dist)) : 0})`;

      let busy = Math.abs(tx - x) > 0.2;
      const km = 1 - Math.exp(-dt * 10);
      figs.forEach((f, i) => {
        let gx = 0;
        let gy = 0;
        let gs = 1;
        if (inside && !reduce) {
          // efek magnet: gambar yang dekat cursor tertarik ke arahnya + sedikit membesar
          const cx = f.offsetLeft + f.offsetWidth / 2 + x;
          const cy = track.offsetTop + f.offsetTop + f.offsetHeight / 2;
          const dx = px - cx;
          const dy = py - cy;
          const k = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
          const e = k * k * (3 - 2 * k);
          gx = Math.max(-18, Math.min(18, dx * 0.12 * e));
          gy = Math.max(-12, Math.min(12, dy * 0.12 * e));
          gs = 1 + 0.045 * e;
        }
        const c = cur[i];
        c.x += (gx - c.x) * km;
        c.y += (gy - c.y) * km;
        c.s += (gs - c.s) * km;
        f.style.transform = `translate3d(${c.x}px,${c.y}px,0) scale(${c.s})`;
        if (Math.abs(gx - c.x) > 0.05 || Math.abs(gy - c.y) > 0.05 || Math.abs(gs - c.s) > 0.001) busy = true;
      });
      raf = busy || inside ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const layout = () => {
      dist = Math.max(0, track.offsetWidth - pin.clientWidth);
      tx = Math.max(-dist, Math.min(0, tx));
      x = Math.max(-dist, Math.min(0, x));
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = pin.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      inside = true;
      // 10% tepi kiri/kanan = ujung galeri, jadi gambar pertama/terakhir mudah dijangkau
      const u = Math.min(1, Math.max(0, (px / r.width - 0.1) / 0.8));
      tx = -u * dist;
      kick();
    };
    const onLeave = () => {
      inside = false;
      kick();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      tx = Math.max(-dist, Math.min(0, tx + (e.key === "ArrowRight" ? -180 : 180)));
      kick();
    };

    layout();
    pin.addEventListener("pointermove", onMove);
    pin.addEventListener("pointerleave", onLeave);
    pin.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(layout);
    ro.observe(pin);
    ro.observe(track);
    return () => {
      cancelAnimationFrame(raf);
      pin.removeEventListener("pointermove", onMove);
      pin.removeEventListener("pointerleave", onLeave);
      pin.removeEventListener("keydown", onKey);
      ro.disconnect();
      pin.classList.remove("is-mag");
      figs.forEach((f) => (f.style.transform = ""));
    };
  }, [items]);

  return (
    <div className="pj-hg">
      <div
        ref={pinRef}
        className="pj-hg-pin"
        tabIndex={0}
        role="group"
        aria-label="Galeri proyek. Gerakkan kursor ke kiri atau kanan, atau gunakan tombol panah."
      >
        <div ref={trackRef} className="pj-hg-track">
          {items.map((g) => (
            <figure className="pj-hg-shot" key={g.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.alt} draggable={false} decoding="async" />
            </figure>
          ))}
        </div>
        <span className="pj-hg-bar" aria-hidden="true">
          <i ref={barRef} />
        </span>
      </div>
    </div>
  );
}