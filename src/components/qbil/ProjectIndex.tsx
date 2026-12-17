"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { NotionProject } from "@/data/projects";
import { dummyDetail } from "@/data/projectDetails";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
/* Fade + naik bertahap. Inline, supaya tetap jalan walau CSS lama masih ter-cache. */
const reveal = (open: boolean, k: number): CSSProperties => ({
  opacity: open ? 1 : 0,
  transform: open ? "none" : "translateY(12px)",
  transition: open
    ? `opacity .5s ease ${0.14 + k * 0.07}s, transform .6s cubic-bezier(.2,.8,.2,1) ${0.14 + k * 0.07}s`
    : "opacity .25s ease, transform .3s ease",
});

/* Style detail ikut di komponen ini, jadi tidak bergantung pada globals.css. */
const DETAIL_CSS = `
.pj-list .pj-in{cursor:pointer;grid-template-columns:2.6rem minmax(0,1.5fr) minmax(0,1.3fr) minmax(0,1.2fr)}
.pj-list .pj-t-btn{display:block;width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer}
.pj-list .pj[data-open] .pj-in::before{transform:scaleX(1)}
.pj-list .pj[data-open] .pj-t{transform:translateX(8px)}

/* Detail: kolom disejajarkan dengan kolom baris di atasnya (tanpa kotak/card) */
.pj-list .pdx-inner{position:relative;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1.3fr) minmax(0,1.2fr);column-gap:18px;row-gap:36px;padding:16px 6px 48px calc(6px + 2.6rem + 18px)}
.pj-list .pdx-rail{position:absolute;left:calc(6px + .3rem);top:18px;bottom:52px;width:1px;pointer-events:none;background:linear-gradient(to bottom,var(--acc),color-mix(in srgb,var(--acc) 35%,transparent) 55%,transparent)}
.pj-list .pdx-rail::before{content:"";position:absolute;left:-3.5px;top:-3px;width:8px;height:8px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 5px color-mix(in srgb,var(--acc) 20%,transparent),0 0 18px color-mix(in srgb,var(--acc) 70%,transparent)}
.pj-list .pdx-cols,.pj-list .pdx-facts{display:contents}

.pj-list .pdx-sec{position:relative;padding-top:20px}
.pj-list .pdx-sec::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--line)}
.pj-list .pdx-sec::after{content:"";position:absolute;left:0;top:0;width:34px;height:1px;background:var(--acc);box-shadow:0 0 10px var(--acc)}
.pj-list .pdx-sec h4{display:flex;align-items:baseline;gap:.7em;margin:0 0 .75rem;font:600 .72rem var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.pj-list .pdx-sec h4 i{font-style:normal;font-variant-numeric:tabular-nums;letter-spacing:.04em;color:var(--mute)}
.pj-list .pdx-sec p{margin:0;font-size:1.02rem;line-height:1.65;letter-spacing:-.012em;color:color-mix(in srgb,var(--ink) 82%,transparent)}
.pj-list .pdx-sec p+p{margin-top:.7rem}

/* Galeri gambar (opsional): tanpa bingkai/card, hanya sudut membulat */
.pj-list .pdx-gal{grid-column:1/-1;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:18px}
.pj-list .pdx-fig{grid-column:span 2;margin:0;min-width:0}
.pj-list .pdx-gal[data-n="2"] .pdx-fig{grid-column:span 3}
.pj-list .pdx-fig.lead{grid-column:1/-1}
.pj-list .pdx-ph{position:relative;overflow:hidden;border-radius:14px;aspect-ratio:16/10;background:color-mix(in srgb,var(--ink) 7%,transparent)}
.pj-list .pdx-fig.lead .pdx-ph{aspect-ratio:21/9}
.pj-list .pdx-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform 1s cubic-bezier(.2,.8,.2,1)}
.pj-list .pdx-ph::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 9%,transparent);pointer-events:none}
.pj-list .pdx-fig:hover .pdx-ph img{transform:scale(1.045)}
.pj-list .pdx-fig figcaption{margin-top:.65rem;font-size:.82rem;line-height:1.4;letter-spacing:-.005em;color:var(--mute)}

.pj-list .pdx-fact{min-width:0}
.pj-list .pdx-fact dt{margin:0 0 .45rem;font:600 .68rem var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}
.pj-list .pdx-fact dd{margin:0;font:600 1.02rem/1.5 var(--font);letter-spacing:-.015em;color:var(--ink)}
.pj-list .pdx-fact dd s{display:inline-block;margin:0 .45em;text-decoration:none;font-weight:400;color:var(--acc);opacity:.85}

.pj-list .pdx-link{grid-column:1/-1;justify-self:start}

@media (max-width:900px){
  .pj-list .pj-in{grid-template-columns:2rem 1fr}
  .pj-list .pdx-inner{grid-template-columns:minmax(0,1fr);row-gap:28px;padding-left:calc(6px + 2rem + 18px)}
  .pj-list .pdx-gal{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
  .pj-list .pdx-fig,.pj-list .pdx-gal[data-n="2"] .pdx-fig{grid-column:span 1}
  .pj-list .pdx-fig.lead{grid-column:1/-1}
}
@media (max-width:600px){
  .pj-list .pdx-inner{padding-left:40px}
  .pj-list .pdx-rail{left:9px}
  .pj-list .pdx-link{justify-self:stretch}
  .pj-list .pdx-fig.lead .pdx-ph{aspect-ratio:16/9}
}
`;

type LenisLike = { scrollTo: (y: number, opts?: Record<string, unknown>) => void };

/**
 * Setelah baris dibuka, geser halaman pelan-pelan supaya baris itu berada sedikit di bawah tepi atas.
 * Gerakan berbasis waktu (ease-in-out), dan tujuan dihitung ulang tiap frame karena baris di atasnya
 * mungkin sedang menutup (tinggi halaman berubah selama animasi). Berhenti kalau pengguna mulai scroll.
 * Mengembalikan fungsi untuk membatalkan.
 */
const FOLLOW_DELAY = 140; // ms: biarkan baris mulai melebar dulu
const FOLLOW_MIN = 900; // ms: durasi minimum
const FOLLOW_MAX = 1700; // ms: durasi maksimum untuk jarak jauh
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function followRow(el: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  const hdr = document.querySelector<HTMLElement>("header");
  const pinned = hdr && ["fixed", "sticky"].includes(getComputedStyle(hdr).position);
  const offset = (pinned && hdr ? hdr.getBoundingClientRect().height : 0) + 28;

  const y0 = window.scrollY;
  const dist = Math.abs(el.getBoundingClientRect().top - offset);
  const duration = reduce ? 0 : Math.min(FOLLOW_MAX, FOLLOW_MIN + dist * 0.35);
  const t0 = performance.now() + (reduce ? 0 : FOLLOW_DELAY);

  let raf = 0;
  const cancel = () => {
    cancelAnimationFrame(raf);
    for (const ev of ["wheel", "touchstart", "keydown"]) window.removeEventListener(ev, cancel);
  };
  for (const ev of ["wheel", "touchstart", "keydown"]) window.addEventListener(ev, cancel, { passive: true });

  const tick = (now: number) => {
    /* posisi tujuan absolut, dihitung ulang karena layout masih bergerak */
    const target = el.getBoundingClientRect().top + window.scrollY - offset;
    const t = duration ? Math.min(1, Math.max(0, (now - t0) / duration)) : 1;
    const y = Math.max(0, y0 + (target - y0) * easeInOut(t));
    if (Math.abs(y - window.scrollY) >= 0.5) {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      /* "instant" wajib: html punya scroll-behavior:smooth, dan itu membuat tiap frame jadi animasi baru */
      else window.scrollTo({ top: y, left: 0, behavior: "instant" as ScrollBehavior });
    }
    if (t < 1) raf = requestAnimationFrame(tick);
    else cancel();
  };
  raf = requestAnimationFrame(tick);
  return cancel;
}

/** DUMMY: semua proyek di arsip memakai teks yang sama sampai detail aslinya diisi. */
const toParas = (t: string | string[]) => (Array.isArray(t) ? t : [t]);

/**
 * Arsip semua proyek dari database Notion, dengan filter peran.
 * Semua baris selalu ada di DOM; filter hanya menutup/membuka pembungkusnya,
 * jadi animasi reveal dari Effects tetap utuh.
 */
export default function ProjectIndex({ projects }: { projects: NotionProject[] }) {
  const roles = useMemo(() => {
    const seen: string[] = [];
    projects.forEach((p) => p.roles.forEach((r) => !seen.includes(r) && seen.push(r)));
    return seen;
  }, [projects]);

  const [role, setRole] = useState("Semua");
  /* Maksimal satu baris terbuka: membuka baris lain otomatis menutup yang lama. */
  const [openName, setOpenName] = useState<string | null>(null);
  const stopFollow = useRef<(() => void) | null>(null);
  useEffect(() => () => stopFollow.current?.(), []);

  const pickRole = (r: string) => {
    setRole(r);
    const cur = projects.find((p) => p.name === openName);
    if (cur && r !== "Semua" && !cur.roles.includes(r)) setOpenName(null);
  };
  const shown = role === "Semua" ? projects.length : projects.filter((p) => p.roles.includes(role)).length;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: DETAIL_CSS }} />
      <div className="pj-bar" role="group" aria-label="Filter proyek berdasarkan peran">
        {["Semua", ...roles].map((r) => (
          <button
            key={r}
            type="button"
            className="pj-pill"
            aria-pressed={role === r}
            onClick={() => pickRole(r)}
          >
            {r}
            <b>{r === "Semua" ? projects.length : projects.filter((p) => p.roles.includes(r)).length}</b>
          </button>
        ))}
      </div>
      <p className="pj-count" aria-live="polite">
        Menampilkan {shown} dari {projects.length} proyek
      </p>

      <ul className="pj-list">
        {projects.map((p, i) => {
          const on = role === "Semua" || p.roles.includes(role);
          const open = on && openName === p.name;
          const did = `pj-d-${i}`;
          return (
            <li key={p.name} className={on ? "pj-wrap" : "pj-wrap off"} aria-hidden={!on}>
              {/* Jangan ubah className di sini: script reveal menambah class "on" ke .rv, dan React akan menimpanya. */}
              <article className="pj rv" data-open={open ? "true" : undefined} style={delay((i % 6) * 70)}>
                <div
                  className="pj-in"
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) return;
                    stopFollow.current?.();
                    setOpenName(open ? null : p.name);
                    if (!open) {
                      const art = (e.currentTarget as HTMLElement).closest("article");
                      if (art) stopFollow.current = followRow(art as HTMLElement);
                    }
                  }}
                >
                  <span className="pj-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="pj-t">
                    <button
                      type="button"
                      className="pj-t-btn"
                      aria-expanded={open}
                      aria-controls={did}
                      tabIndex={on ? 0 : -1}
                    >
                      {p.name}
                      {p.collection ? <small>{p.collection}</small> : null}
                    </button>
                  </h3>
                  <div className="pj-tags">
                    {p.roles.length ? p.roles.map((r) => <span key={r}>{r}</span>) : <em>&mdash;</em>}
                  </div>
                  <div className="pj-meta">
                    {p.languages.length ? (
                      <p>
                        <em>Bahasa</em>
                        {p.languages.join(" \u00b7 ")}
                      </p>
                    ) : null}
                    {p.tools.length ? (
                      <p>
                        <em>Tools</em>
                        {p.tools.join(" \u00b7 ")}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Detail: grid 0fr -> 1fr supaya tinggi beranimasi mulus tanpa JS ukur. */}
                <div
                  id={did}
                  className="pdx"
                  role="region"
                  aria-label={`Detail ${p.name}`}
                  style={{
                    display: "grid",
                    gridTemplateRows: open ? "1fr" : "0fr",
                    transition: "grid-template-rows .6s cubic-bezier(.2,.8,.2,1)",
                  }}
                >
                  <div
                    className="pdx-clip"
                    style={{
                      minHeight: 0,
                      overflow: "hidden",
                      visibility: open ? "visible" : "hidden",
                      transition: open ? "visibility 0s" : "visibility 0s linear .6s",
                    }}
                  >
                    <div className="pdx-inner">
                      <span
                        className="pdx-rail"
                        aria-hidden="true"
                        style={{
                          clipPath: open ? "inset(-10px -10px 0 -10px)" : "inset(-10px -10px 100% -10px)",
                          transition: `clip-path ${open ? ".9s" : ".35s"} cubic-bezier(.2,.8,.2,1) ${open ? ".1s" : "0s"}`,
                        }}
                      />
                      <div className="pdx-cols">
                        {(p.sections ?? dummyDetail.sections).map((sec, k) => (
                          <div className="pdx-sec" key={sec.title} style={reveal(open, k)}>
                            <h4>
                              <i>{String(k + 1).padStart(2, "0")}</i>
                              {sec.title}
                            </h4>
                            {toParas(sec.text).map((t, n) => (
                              <p key={n}>{t}</p>
                            ))}
                          </div>
                        ))}
                      </div>
                      {p.images && p.images.length > 0 ? (
                        <div className="pdx-gal" data-n={Math.min(p.images.length, 4)} style={reveal(open, 3)}>
                          {p.images.map((img, k) => (
                            <figure
                              key={`${img.src}-${k}`}
                              className={p.images!.length === 1 || (p.images!.length >= 4 && k === 0) ? "pdx-fig lead" : "pdx-fig"}
                            >
                              <div className="pdx-ph">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img.src}
                                  alt={img.alt ?? `${p.name} (${k + 1})`}
                                  loading="lazy"
                                  decoding="async"
                                  draggable={false}
                                  onError={(e) => {
                                    /* file belum ada: sembunyikan gambarnya saja, jangan tampilkan ikon rusak */
                                    (e.currentTarget.closest(".pdx-fig") as HTMLElement | null)?.style.setProperty("display", "none");
                                  }}
                                />
                              </div>
                              {img.caption ? <figcaption>{img.caption}</figcaption> : null}
                            </figure>
                          ))}
                        </div>
                      ) : null}
                      <dl className="pdx-facts">
                        {(
                          [
                            ["Peran", p.roles],
                            ["Bahasa", p.languages],
                            ["Tools", p.tools],
                          ] as [string, string[]][]
                        )
                          .filter(([, v]) => v.length > 0)
                          .map(([label, v], f) => (
                            <div className="pdx-fact" key={label} style={reveal(open, 4 + f)}>
                              <dt>{label}</dt>
                              <dd>
                                {v.map((x, n) => (
                                  <span key={x}>
                                    {n > 0 ? <s aria-hidden="true">/</s> : null}
                                    {x}
                                  </span>
                                ))}
                              </dd>
                            </div>
                          ))}
                      </dl>
                      {p.liveUrl ? (
                        <a
                          className="pj-link pdx-link"
                          style={reveal(open, 7)}
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={open ? 0 : -1}
                        >
                          <span className="pj-link-txt">
                            <b>Buka {p.name}</b>
                            <small>{p.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</small>
                          </span>
                          <span className="pj-link-ico" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M7 17 17 7M8 7h9v9" />
                            </svg>
                          </span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </>
  );
}