"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export type RevealVariant = "fade" | "up" | "left" | "right" | "scale";

const from: Record<RevealVariant, gsap.TweenVars> = {
  fade: { opacity: 0 },
  up: { opacity: 0, y: 48 },
  left: { opacity: 0, x: -72 },
  right: { opacity: 0, x: 72 },
  scale: { opacity: 0, scale: 0.85 },
};

/** Fade / slide / scale reveal, played once when the element scrolls into view. */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          ...from[variant],
          duration: 1,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}