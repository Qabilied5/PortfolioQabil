"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Scroll-scrubbing: a thin bar whose width is tied directly to page scroll. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });
  });

  return (
    <div
      ref={bar}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-linear-to-r from-accent-deep via-accent to-accent-soft"
      style={{ transform: "scaleX(0)", transformOrigin: "left" }}
    />
  );
}