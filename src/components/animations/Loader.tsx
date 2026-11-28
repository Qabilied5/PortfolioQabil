"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

function markReady() {
  document.documentElement.dataset.ready = "true";
  window.dispatchEvent(new Event("app:ready"));
}

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.style.display = "none";
        markReady();
        return;
      }

      document.documentElement.style.overflow = "hidden";
      const progress = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          el.style.display = "none";
          document.documentElement.style.overflow = "";
          markReady();
        },
      });

      tl.to(progress, {
        value: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counter.current) counter.current.textContent = String(Math.round(progress.value));
        },
      }).to(el, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "+=0.2");

      return () => {
        tl.kill();
        document.documentElement.style.overflow = "";
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] flex items-end justify-between bg-background p-[var(--space-gutter)]"
    >
      <p className="font-mono text-sm text-muted">Memuat</p>
      <p className="font-mono text-[clamp(4rem,15vw,12rem)] leading-none">
        <span ref={counter}>0</span>%
      </p>
    </div>
  );
}