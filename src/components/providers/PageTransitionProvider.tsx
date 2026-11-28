"use client";

import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";

const TransitionContext = createContext<(href: string) => void>(() => {});

export const usePageTransition = () => useContext(TransitionContext);

/**
 * App Router has no built-in exit animation, so a full-screen panel covers the
 * page, the route changes underneath it, then the panel lifts away.
 */
export default function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  useGSAP(() => {
    gsap.set(overlay.current, { yPercent: 100 });
  });

  useEffect(() => {
    const el = overlay.current;
    if (!pending.current || !el) return;
    pending.current = false;
    window.scrollTo(0, 0);
    gsap.to(el, {
      yPercent: -100,
      duration: 0.8,
      delay: 0.1,
      ease: "power4.inOut",
      onComplete: () => {
        el.style.pointerEvents = "none";
      },
    });
  }, [pathname]);

  function navigate(href: string) {
    const el = overlay.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced) {
      router.push(href);
      return;
    }
    if (href === pathname) return;

    el.style.pointerEvents = "auto";
    gsap.fromTo(
      el,
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 0.7,
        ease: "power4.inOut",
        onComplete: () => {
          pending.current = true;
          router.push(href);
        },
      },
    );
  }

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div
        ref={overlay}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] bg-accent-deep"
      />
    </TransitionContext.Provider>
  );
}