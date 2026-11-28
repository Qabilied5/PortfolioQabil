"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { processSteps } from "@/data/skills";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Horizontal scroll section. On desktop (without reduced motion) the section is
 * pinned and vertical scroll drives the track sideways, scrubbed to scroll.
 * Otherwise the steps simply stack vertically.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el) return;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        tl.to(el, { x: () => -distance(), ease: "none" }, 0).to(bar.current, { scaleX: 1, ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="process"
      className="scroll-mt-20 py-[var(--space-section)] motion-safe:md:flex motion-safe:md:h-svh motion-safe:md:flex-col motion-safe:md:justify-center motion-safe:md:overflow-hidden motion-safe:md:py-0"
    >
      <Container>
        <SectionHeading label="Proses" title="Dari ide sampai rilis." />
      </Container>

      <div
        ref={track}
        className="flex flex-col gap-6 pl-[calc(max(0px,(100vw_-_76rem)/2)_+_var(--space-gutter))] pr-[var(--space-gutter)] motion-safe:md:w-max motion-safe:md:flex-row motion-safe:md:gap-8"
      >
        {processSteps.map((s, i) => (
          <article
            key={s.title}
            className="rounded-3xl border border-border bg-surface p-8 sm:p-10 motion-safe:md:w-[min(28rem,70vw)] motion-safe:md:shrink-0"
          >
            <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{s.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
          </article>
        ))}
      </div>

      <Container className="mt-10 hidden motion-safe:md:block">
        <div className="h-px bg-border">
          <div
            ref={bar}
            className="h-px bg-accent"
            style={{ transform: "scaleX(0)", transformOrigin: "left" }}
          />
        </div>
      </Container>
    </section>
  );
}