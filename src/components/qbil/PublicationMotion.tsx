"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Animasi masuk section Publikasi: buku berputar ke posisinya, teks berurutan, angka menghitung naik. */
export default function PublicationMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const restore: (() => void)[] = [];

        gsap.utils.toArray<HTMLElement>(".pub", root.current).forEach((pub) => {
          const q = gsap.utils.selector(pub);
          const tl = gsap.timeline({
            defaults: { duration: 0.8, ease: "power3.out" },
            scrollTrigger: { trigger: pub, start: "top 75%", once: true },
          });

          tl.from(q(".pub-yr, .pub-venue"), { opacity: 0, x: -32, stagger: 0.1, clearProps: "opacity,transform" })
            .from(q(".pub-book"), { opacity: 0, y: 70, scale: 0.85, duration: 1.2, clearProps: "opacity,transform" }, 0.15)
            /* Nilai akhir sama dengan pose diam di PublicationBook. */
            .fromTo(q(".bk3d"), { rotationY: -150, rotationX: 8 }, { rotationY: 24, rotationX: -6, duration: 1.8, ease: "power3.inOut" }, 0.15)
            .from(q(".pub-t, .pub-au, .pub-sum"), { opacity: 0, y: 34, stagger: 0.12, clearProps: "opacity,transform" }, 0.2)
            .from(q(".pub-stats > div"), { opacity: 0, y: 24, stagger: 0.12, clearProps: "opacity,transform" }, 0.6)
            .from(q(".pub-kw, .pub-act, .pub-lic"), { opacity: 0, y: 18, stagger: 0.1, clearProps: "opacity,transform" }, 1);

          q(".pub-stats dt").forEach((node, i) => {
            const el = node as HTMLElement;
            const text = el.textContent ?? "";
            const match = /^(\d+(?:,\d+)?)(.*)$/.exec(text);
            if (!match) return;
            const [, num, suffix] = match;
            const digits = num.split(",")[1]?.length ?? 0;
            const format = (v: number) => v.toFixed(digits).replace(".", ",") + suffix;
            const counter = { v: 0 };
            restore.push(() => {
              el.textContent = text;
            });
            el.textContent = format(0);
            tl.to(counter, { v: Number(num.replace(",", ".")), duration: 1.4, ease: "power2.out", onUpdate: () => void (el.textContent = format(counter.v)) }, 0.7 + i * 0.12);
          });
        });

        return () => restore.forEach((fn) => fn());
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
