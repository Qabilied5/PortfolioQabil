"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAppReady } from "@/hooks/useAppReady";
import TransitionLink from "@/components/ui/TransitionLink";

const items = [
  { key: "home", label: "Beranda", href: "/" },
  { key: "about", label: "Tentang", href: "/#about" },
  { key: "work", label: "Karya", href: "/#work" },
  { key: "contact", label: "Kontak", href: "/#contact" },
];

// Home-page sections in page order, mapped to the nav item each one highlights.
const sections = [
  { id: "about", key: "about" },
  { id: "stack", key: "about" },
  { id: "design", key: "about" },
  { id: "process", key: "about" },
  { id: "work", key: "work" },
  { id: "services", key: "work" },
  { id: "contact", key: "contact" },
];

const itemClass =
  "relative block rounded-full px-3 py-2.5 text-[13px] transition-colors duration-300 sm:px-5 sm:text-sm";

export default function Navbar() {
  const pathname = usePathname();
  const ready = useAppReady();
  const [spy, setSpy] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = "home";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.key;
      }
      setSpy(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const active = pathname.startsWith("/projects") ? "work" : pathname === "/" ? spy : null;

  function toTop(e: MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6">
      <nav
        aria-label="Utama"
        className={cn(
          "pointer-events-auto rounded-full border border-white/10 p-1.5 backdrop-blur-xl backdrop-saturate-150 transition-all duration-700 ease-[var(--ease-out-expo)] motion-reduce:transition-none",
          ready ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
        )}
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.22), rgba(15,12,24,0.55) 70%)",
          boxShadow:
            "0 10px 40px -10px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        <ul className="flex items-center gap-0.5">
          {items.map((item) => {
            const isActive = active === item.key;
            const cls = cn(itemClass, isActive ? "text-foreground" : "text-muted hover:text-foreground");
            const dot = (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent shadow-glow transition-all duration-300",
                  isActive ? "scale-100 opacity-100" : "scale-0 opacity-0",
                )}
              />
            );

            return (
              <li key={item.key}>
                {item.key === "home" ? (
                  <TransitionLink
                    href={item.href}
                    onClick={toTop}
                    className={cls}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                    {dot}
                  </TransitionLink>
                ) : (
                  <Link
                    href={item.href}
                    className={cls}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                    {dot}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}