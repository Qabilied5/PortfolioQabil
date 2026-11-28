"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useAppReady } from "@/hooks/useAppReady";

/**
 * Hero entrance. Children marked [data-line] slide up from a masked line;
 * children marked [data-fade] fade in. Waits for the Loader to finish.
 */
export default function LineReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const ready = useAppReady();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ready) {
          gsap.set("[data-line]", { yPercent: 110 });
          gsap.set("[data-fade]", { opacity: 0, y: 20 });
          return;
        }
        gsap.fromTo(
          "[data-line]",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12 },
        );
        gsap.fromTo(
          "[data-fade]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, delay: 0.5 },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <div ref={ref} data-shrink>
      {children}
    </div>
  );
}