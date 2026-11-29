"use client";

import { useEffect, useState } from "react";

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

/** Floating, centered glassmorphism navbar with an active-section dot and a scroll progress line. */
export default function Navbar() {
  const [active, setActive] = useState("home");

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
      <nav className="pill" aria-label="Utama">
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
            <button id="tema" type="button" aria-label="Ganti tema terang atau gelap">
              Tema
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
