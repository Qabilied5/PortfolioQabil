"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/lib/gsap"; // sesuaikan path ke file gsap.ts Anda

const items = [
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
  { id: "proses", label: "Proses" },
  { id: "keahlian", label: "Keahlian" },
  { id: "sertifikat", label: "Sertifikat" },
];

// Page sections in order, mapped to the nav item each one highlights.
const watch: [string, string][] = [
  ["tentang", "tentang"],
  ["proyek", "proyek"],
  ["arsip", "proyek"],
  ["proses", "proses"],
  ["keahlian", "keahlian"],
  ["layanan", "keahlian"],
  ["jalan", "keahlian"],
  ["sertifikat", "sertifikat"],
  ["cv", "sertifikat"],
  ["faq", "sertifikat"],
  ["kontak", "kontak"],
];

type Theme = "light" | "dark";

// Variabel warna tiap tema (samakan dengan nilai di globals.css). Dipakai GSAP untuk
// menganimasikan warna navbar dan sebagai warna lingkaran animasi.
const VARS: Record<Theme, Record<string, string>> = {
  light: {
    "--surface": "rgb(255,255,255)",
    "--bg": "rgb(251,251,253)",
    "--ink": "rgb(29,29,31)",
    "--mute": "rgb(110,110,115)",
    "--acc": "rgb(0,113,227)",
    "--line": "rgba(0,0,0,0.1)",
  },
  dark: {
    "--surface": "rgb(29,29,31)",
    "--bg": "rgb(0,0,0)",
    "--ink": "rgb(245,245,247)",
    "--mute": "rgb(161,161,166)",
    "--acc": "rgb(41,151,255)",
    "--line": "rgba(255,255,255,0.14)",
  },
};

// Theme lives on <html data-theme>. React just subscribes to it (no setState inside effects).
const subscribeTheme = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => {
    mo.disconnect();
    mq.removeEventListener("change", cb);
  };
};
const getTheme = (): Theme =>
  (document.documentElement.dataset.theme as Theme | undefined) ??
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const getServerTheme = (): Theme => "light";

/** Floating, centered glassmorphism navbar with an active-section dot and a scroll progress line. */
export default function Navbar() {
  const [active, setActive] = useState("home");
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const temaRef = useRef<HTMLButtonElement>(null);
  const pillRef = useRef<HTMLElement>(null);

  // Restore the saved choice by writing to the DOM (external system), not React state.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
    } catch {}
  }, []);

  const busy = useRef(false);

  const toggleTheme = () => {
    if (busy.current) return;
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };

    const btn = temaRef.current;
    if (!btn || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    // Lingkaran polos (warna tema tujuan) yang membesar dari titik tombol, hanya pakai transform -> ringan.
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const dot = document.createElement("div");
    Object.assign(dot.style, {
      position: "fixed",
      left: `${x - radius}px`,
      top: `${y - radius}px`,
      width: `${radius * 2}px`,
      height: `${radius * 2}px`,
      borderRadius: "50%",
      background: VARS[next]["--bg"],
      zIndex: "49", // di bawah navbar (z-index 50) supaya tombol tetap terlihat
      pointerEvents: "none",
      willChange: "transform, opacity",
    });
    document.body.appendChild(dot);

    // Navbar: kunci warna lama lewat variabel inline, lalu GSAP menganimasikannya ke warna baru
    // bersamaan dengan lingkaran. Saat tema benar-benar diganti, nilainya sudah sama -> tidak ada kedipan.
    const pill = pillRef.current;
    const keys = Object.keys(VARS.light);
    if (pill) for (const k of keys) pill.style.setProperty(k, VARS[theme][k]);

    busy.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        dot.remove();
        busy.current = false;
      },
    });
    tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.5, ease: "power2.inOut" }, 0);
    if (pill) tl.to(pill, { ...VARS[next], duration: 0.5, ease: "power2.inOut" }, 0);
    tl.add(() => {
      apply(); // ganti tema saat layar sudah tertutup lingkaran
      if (pill) for (const k of keys) pill.style.removeProperty(k);
    }).to(dot, { opacity: 0, duration: 0.25, ease: "power1.out" });
  };

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = "home";
      for (const [id, key] of watch) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = key;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="pill-wrap">
      <nav ref={pillRef} className="pill" aria-label="Utama">
        <ul>
          <li>
            <a className="logo" href="#atas" data-active={active === "home"}>
              Qbil
            </a>
          </li>
          {items.map((i) => (
            <li key={i.id} className="hide">
              <a href={`#${i.id}`} data-active={active === i.id}>
                {i.label}
              </a>
            </li>
          ))}
          <li>
            <button
              ref={temaRef}
              id="tema"
              type="button"
              onClick={toggleTheme}
              title={theme === "dark" ? "Dark" : "Light"}
              aria-label={theme === "dark" ? "Tema Dark, klik untuk ganti ke Light" : "Tema Light, klik untuk ganti ke Dark"}
            >
              {theme === "dark" ? "Dark" : "Light"}
            </button>
          </li>
          <li>
            <a className="kontak" href="#kontak" data-active={active === "kontak"}>
              Kontak
            </a>
          </li>
        </ul>
        <div className="bar" id="bar" />
      </nav>
    </header>
  );
}