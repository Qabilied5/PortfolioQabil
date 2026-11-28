"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";

// Tuning
const ZONE = 0.55; // share of the half-viewport that stays at normal size (0 to 1)
const MIN_SCALE = 0.82; // scale at the very top/bottom edge of the screen
const MIN_OPACITY = 0.3; // opacity at the very top/bottom edge of the screen

/**
 * Blocks marked [data-shrink] shrink and fade as they approach the top or
 * bottom edge of the viewport. A block that spans the viewport centre stays
 * at full size, so tall blocks are not shrunk while you are reading them.
 */
export default function EdgeShrink() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-shrink]"));
    if (!els.length) return;

    let frame = 0;

    const clear = () => {
      for (const el of els) {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.transformOrigin = "";
      }
    };

    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;

      // Measure untransformed boxes so the effect does not feed back into itself.
      for (const el of els) el.style.transform = "";
      const rects = els.map((el) => el.getBoundingClientRect());

      els.forEach((el, i) => {
        const { top, bottom } = rects[i];
        const dist = mid < top ? top - mid : mid > bottom ? mid - bottom : 0;
        const raw = Math.min(1, Math.max(0, (dist / mid - ZONE) / (1 - ZONE)));
        const d = raw * raw * (3 - 2 * raw);

        if (d === 0) {
          el.style.opacity = "";
          el.style.transformOrigin = "";
          return;
        }
        el.style.transformOrigin = (top + bottom) / 2 < mid ? "50% 100%" : "50% 0%";
        el.style.transform = `scale(${1 - (1 - MIN_SCALE) * d})`;
        el.style.opacity = String(1 - (1 - MIN_OPACITY) * d);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    ScrollTrigger.addEventListener("refreshInit", clear);
    ScrollTrigger.addEventListener("refresh", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", clear);
      ScrollTrigger.removeEventListener("refresh", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      clear();
    };
  }, [pathname]);

  return null;
}