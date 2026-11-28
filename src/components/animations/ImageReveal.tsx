"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Image reveal: the frame opens with a clip-path wipe, and the content inside
 * drifts slightly with scroll (inner parallax). Put an image or any block inside.
 */
export default function ImageReveal({
  children,
  className,
  drift = 8,
}: {
  children: ReactNode;
  className?: string;
  drift?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          frame.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "power4.inOut",
            scrollTrigger: { trigger: frame.current, start: "top 85%", once: true },
          },
        );
        gsap.set(inner.current, { scale: 1.25 });
        gsap.fromTo(
          inner.current,
          { yPercent: -drift },
          {
            yPercent: drift,
            ease: "none",
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={cn("overflow-hidden rounded-3xl", className)}>
      <div ref={inner} className="size-full">
        {children}
      </div>
    </div>
  );
}