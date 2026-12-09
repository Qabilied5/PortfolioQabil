"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { projectDetails } from "@/data/projectDetails";

/**
 * Behaviour layer for the page markup: reveal effects, hero text selection,
 * counters, marquee, cursor, tilt and the FAQ accordion. It enhances server-rendered
 * markup and runs once per page load.
 */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.qbilInit) return;
    root.dataset.qbilInit = "1";

    const $ = <T extends HTMLElement = HTMLElement>(s: string) =>
      Array.from(document.querySelectorAll<T>(s));
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const hero = document.getElementById("hero");
    const h1 = document.getElementById("h1");
    const box = document.getElementById("box");
    const hint = document.getElementById("hint");
    const lab = document.getElementById("lab");
    const bar = document.getElementById("bar");
    const st = document.querySelector<HTMLElement>(".stick");
    if (!hero || !h1 || !box || !hint || !lab || !bar || !st) return;

    /* ---------- smooth anchor links (Lenis when available) ---------- */
    $<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        const target = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
        if (!target) return;
        e.preventDefault();
        if (window.__lenis) window.__lenis.scrollTo(target, { offset: -64 });
        else target.scrollIntoView({ behavior: "smooth" });
      });
    });

    /* ---------- reveal on scroll ---------- */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("on");
          const b = el.querySelector<HTMLElement>("b[data-n]");
          if (b) count(b);
          if (el.classList.contains("sk")) pct(el);
          setTimeout(
            () => el.classList.add("rdy"),
            2200 + (parseInt(el.style.getPropertyValue("--d")) || 0),
          );
        }),
      { threshold: 0.2 },
    );
    $(".rv").forEach((el) => io.observe(el));

    /* ---------- hero: text selection driven by scroll ---------- */
    h1.innerHTML = (h1.textContent ?? "")
      .split(" ")
      .map((w) => `<span class="w">${w}</span>`)
      .join(" ");
    const words = $("#h1 .w");
    let tick = false;

    const upd = () => {
      tick = false;
      const r = hero.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const k = Math.round(Math.min(1, p * 1.3) * words.length);
      words.forEach((w, i) => w.classList.toggle("s", i < k));
      const sc = 0.94 + p * 0.06;
      box.style.transform = `scale(${sc})`;
      box.classList.toggle("on", p > 0.04);
      lab.textContent = `Heading 1 \u00b7 ${Math.round(box.offsetWidth * sc)} \u00d7 ${Math.round(box.offsetHeight * sc)}`;
      hint.style.opacity = String(Math.max(0, 1 - p * 6));
      st.style.setProperty("--s", String(1 + p * 0.35));
      const max = root.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!tick) {
          tick = true;
          requestAnimationFrame(upd);
        }
      },
      { passive: true },
    );
    window.addEventListener("resize", upd);
    upd();

    /* ---------- theme toggle ---------- */
    const tema = document.getElementById("tema");
    if (tema) {
      tema.onclick = () => {
        const cur =
          root.dataset.theme ||
          (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        root.dataset.theme = cur === "dark" ? "light" : "dark";
      };
    }

    /* ---------- reveal variants ---------- */
    const fx = (s: string, t: string, f?: (el: HTMLElement, i: number) => void) =>
      $(s).forEach((el, i) => {
        el.dataset.fx = t;
        if (f) f(el, i);
      });
    const sv = (el: HTMLElement, o: Record<string, string>) =>
      Object.entries(o).forEach(([k, v]) => el.style.setProperty(`--${k}`, v));

    fx(".kick.rv,.lead.rv", "wipe");
    fx(".tile", "wipe", (e, i) =>
      sv(e, {
        cf: ["0 100% 0 0", "0 0 0 100%", "100% 0 0 0", "0 0 100% 0"][i % 4],
        rr: "28px",
      }),
    );
    fx(".step", "flip");
    fx(".stat", "pop", (e, i) => sv(e, { r: `${i % 2 ? 10 : -10}deg` }));
    fx(".sk", "slide", (e, i) => sv(e, { x: i ? "90px" : "-90px", sk: i ? "-6deg" : "6deg" }));
    fx(".svc .card", "wipe", (e) => sv(e, { cf: "0 0 100% 0", rr: "28px" }));
    fx(".quotes .card", "deal", (e, i) =>
      sv(e, { x: `${[-140, 0, 140][i]}px`, r: `${[-10, 5, 10][i]}deg` }),
    );
    fx("ol.tl li", "slide", (e) => sv(e, { x: "-60px", sk: "5deg" }));
    fx(".split>.rv", "slide", (e, i) =>
      sv(e, { x: i ? "90px" : "-90px", sk: i ? "-6deg" : "6deg" }),
    );
    fx(".faq.rv", "wipe", (e) => sv(e, { cf: "0 0 100% 0" }));
    /* notion-v3: reveal variants for the new sections */
    fx(".cert-row", "stamp", (e, i) => sv(e, { r: `${i % 2 ? 4 : -4}deg` }));
    fx(".pj", "draw");
    fx(".cv-frame", "iris");
    fx(".cv-badge", "pop", (e, i) => sv(e, { r: `${i ? 12 : -12}deg` }));

    /* notion-v3: IntersectionObserver never fires for targets that are fully clipped by
       clip-path (wipe / iris start state), so those are revealed from scroll position. */
    const clipped = $(".rv").filter((el) => el.dataset.fx === "wipe" || el.dataset.fx === "iris");
    clipped.forEach((el) => io.unobserve(el));
    const sweep = () => {
      const vh = window.innerHeight;
      for (let i = clipped.length - 1; i >= 0; i--) {
        const el = clipped[i];
        const r = el.getBoundingClientRect();
        if (r.top > vh * 0.9 || r.bottom < 0) continue;
        clipped.splice(i, 1);
        el.classList.add("on");
        setTimeout(() => el.classList.add("rdy"), 2200 + (parseInt(el.style.getPropertyValue("--d")) || 0));
      }
    };
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("resize", sweep);
    sweep();
    fx(".btn.rv,.links.rv", "pop", (e) => sv(e, { r: "-6deg" }));

    const chipBox = document.querySelector<HTMLElement>(".chips");
    if (chipBox) chipBox.classList.remove("rv");
    $(".chip").forEach((c, i) => {
      c.classList.add("rv");
      c.dataset.fx = "pop";
      sv(c, { r: `${(i * 37) % 30 - 15}deg`, d: `${i * 80}ms` });
      io.observe(c);
    });

    /* ---------- kartu project: setelah animasi placeholder selesai, gambar project muncul ---------- */
    const normName = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const showCardImage = (tile: HTMLElement) => {
      if (tile.dataset.img) return;
      const art = tile.querySelector<HTMLElement>(".art");
      const name = tile.querySelector("h3")?.textContent ?? "";
      const key = Object.keys(projectDetails).find((k) => normName(k) === normName(name));
      const d = key ? projectDetails[key] : undefined;
      if (!art || !d?.image) return;
      tile.dataset.img = "1";
      const wrap = document.createElement("div");
      wrap.className = "art-img";
      wrap.setAttribute("aria-hidden", "true");
      const img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      img.style.objectPosition = d.imagePosition ?? "center top";
      img.onload = () => {
        wrap.append(img);
        art.append(wrap);
        requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add("on")));
      };
      img.src = d.image;
    };
    const tileWatch = new MutationObserver((ms) =>
      ms.forEach((m) => {
        const t = m.target as HTMLElement;
        if (t.classList.contains("rdy")) showCardImage(t);
      }),
    );
    $(".tile").forEach((t) => {
      if (t.classList.contains("rdy")) showCardImage(t);
      else tileWatch.observe(t, { attributes: true, attributeFilter: ["class"] });
    });

    /* ---------- split text into words / characters ---------- */
    let si = 0;
    function split(el: HTMLElement, chars: boolean) {
      si = 0;
      const ns = Array.from(el.childNodes);
      el.textContent = "";
      el.classList.add("sp");
      const unit = (n: Node | string) => {
        const s = document.createElement("span");
        s.setAttribute("aria-hidden", "true");
        if (chars) {
          s.className = "ch";
          s.style.setProperty("--i", String(si++));
          s.append(n);
          return s;
        }
        s.className = "ln";
        const w = document.createElement("span");
        w.className = "wd";
        w.style.setProperty("--i", String(si++));
        w.append(n);
        s.append(w);
        return s;
      };
      ns.forEach((n) => {
        if (n.nodeType !== 3) {
          el.append(unit(n));
          return;
        }
        (n.textContent ?? "").split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (!t.trim()) {
            el.append(" ");
            return;
          }
          if (chars) {
            const w = document.createElement("span");
            w.className = "wrd";
            Array.from(t).forEach((c) => w.append(unit(c)));
            el.append(w);
          } else el.append(unit(t));
        });
      });
    }

    if (!rm) {
      $("h2").forEach((h) => {
        h.setAttribute("aria-label", h.textContent ?? "");
        split(h, false);
      });
      $(".cta").forEach((h) => {
        h.setAttribute("aria-label", h.textContent ?? "");
        split(h, true);
      });
      words.forEach((w, i) => w.style.setProperty("--i", String(i)));
    }

    /* ---------- counters and percentage meters ---------- */
    function count(b: HTMLElement) {
      const n = Number(b.dataset.n);
      const plus = b.dataset.plus !== undefined;
      b.setAttribute("aria-label", plus ? `${n}+` : String(n));
      if (rm) {
        b.textContent = plus ? `${n}+` : String(n);
        return;
      }
      const ds = String(n).split("");
      b.innerHTML =
        ds
          .map(
            (_, j) =>
              `<span class="dg" aria-hidden="true"><span style="--j:${j}">${Array.from(
                { length: 20 },
                (__, k) => `<i>${k % 10}</i>`,
              ).join("")}</span></span>`,
          )
          .join("") + (plus ? '<span class="pl" aria-hidden="true">+</span>' : "");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          b.querySelectorAll<HTMLElement>(".dg>span").forEach((s, j) => {
            s.style.transform = `translateY(-${(10 + Number(ds[j])) * 5}%)`;
          });
          b.querySelector(".pl")?.classList.add("on");
        }),
      );
    }

    function pct(el: HTMLElement) {
      el.querySelectorAll<HTMLElement>(".row").forEach((r) => {
        const s = r.lastElementChild as HTMLElement | null;
        if (!s) return;
        const label = s.textContent ?? "";
        const n = parseInt(label, 10);
        if (rm || Number.isNaN(n) || !label.endsWith("%")) return;
        const t0 = performance.now() + 300;
        const f = (t: number) => {
          const p = Math.min(1, Math.max(0, (t - t0) / 1400));
          const e = 1 - Math.pow(1 - p, 3);
          s.textContent = `${Math.round(n * e)}%`;
          if (p < 1) requestAnimationFrame(f);
        };
        f(t0);
      });
    }

    /* ---------- motion layer ---------- */
    const tl = document.querySelector<HTMLElement>("ol.tl");

    if (!rm) {
      const brand = document.querySelector(".logo")?.textContent ?? "";
      const cur = document.createElement("div");
      cur.className = "cur";
      cur.setAttribute("aria-hidden", "true");
      cur.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 2l17 8.5-7.2 2.2L9.8 20z" fill="#AF52DE" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><span>${brand}</span>`;
      st.append(cur);

      const mq = document.querySelector<HTMLElement>(".mq-t");
      if (mq) mq.innerHTML += mq.innerHTML;
      const cta = document.querySelector<HTMLElement>(".cta");
      const chs = $(".cta .ch");

      let cx = st.clientWidth * 0.82;
      let cy = st.clientHeight * 0.8;
      let tx = cx;
      let ty = cy;
      let ly = window.scrollY;
      let vel = 0;
      let dir = 1;
      let mxv = 0;

      const loop = () => {
        const hr = hero.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -hr.top / (hr.height - window.innerHeight)));
        const sel = words.filter((w) => w.classList.contains("s"));
        if (sel.length) {
          const r = sel[sel.length - 1].getBoundingClientRect();
          const s = st.getBoundingClientRect();
          tx = r.right - s.left + 4;
          ty = r.bottom - s.top - 6;
        } else {
          tx = st.clientWidth * 0.82;
          ty = st.clientHeight * 0.8;
        }
        cx += (tx - cx) * 0.14;
        cy += (ty - cy) * 0.14;
        cur.style.transform = `translate(${cx}px,${cy}px) rotate(${Math.max(-15, Math.min(15, (tx - cx) * 0.15))}deg)`;
        cur.style.opacity = sel.length && p < 0.97 ? "1" : "0";

        const dy = window.scrollY - ly;
        ly = window.scrollY;
        vel += (dy - vel) * 0.12;
        if (Math.abs(vel) > 0.5) dir = vel > 0 ? 1 : -1;
        if (mq) {
          mxv -= dir * (0.8 + Math.min(Math.abs(vel), 60) * 0.35);
          const half = mq.scrollWidth / 2;
          if (mxv <= -half) mxv += half;
          if (mxv > 0) mxv -= half;
          mq.style.transform = `translateX(${mxv}px) skewX(${Math.max(-14, Math.min(14, -vel * 0.5))}deg)`;
        }
        if (tl) {
          const tr = tl.getBoundingClientRect();
          tl.style.setProperty(
            "--tp",
            String(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - tr.top) / tr.height))),
          );
        }
      };
      gsap.ticker.add(loop);

      if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
        window.addEventListener("pointermove", (e) => {
          st.style.setProperty("--mx", `${(e.clientX / window.innerWidth - 0.5) * 70}px`);
          st.style.setProperty("--my", `${(e.clientY / window.innerHeight - 0.5) * 70}px`);
          if (!cta) return;
          const cr = cta.getBoundingClientRect();
          if (cr.bottom > 0 && cr.top < window.innerHeight) {
            chs.forEach((c) => {
              const r = c.getBoundingClientRect();
              const dx = e.clientX - (r.left + r.width / 2);
              const dy = e.clientY - (r.top + r.height / 2);
              const f = Math.max(0, 1 - Math.hypot(dx, dy) / 220);
              c.style.translate = `${-dx * f * 0.18}px ${-dy * f * 0.18}px`;
              c.style.scale = String(1 + f * 0.3);
              c.style.rotate = `${-dx * f * 0.05}deg`;
            });
          }
        });

        $(".btn").forEach((b) => {
          b.addEventListener("pointermove", (e) => {
            const r = b.getBoundingClientRect();
            b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
          });
          b.addEventListener("pointerleave", () => {
            b.style.translate = "";
          });
        });

        $(".tile").forEach((t) => {
          t.addEventListener("pointermove", (e) => {
            const r = t.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width;
            const y = (e.clientY - r.top) / r.height;
            t.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg) scale(1.02)`;
            t.style.setProperty("--gx", `${x * 100}%`);
            t.style.setProperty("--gy", `${y * 100}%`);
          });
          t.addEventListener("pointerleave", () => {
            t.style.transform = "";
          });
        });
      }

      $<HTMLDetailsElement>("details").forEach((det) => {
        const s = det.querySelector("summary");
        const p = det.querySelector<HTMLElement>("p");
        if (!s || !p) return;
        s.addEventListener("click", (e) => {
          e.preventDefault();
          if (det.dataset.busy) return;
          det.dataset.busy = "1";
          const open = det.open;
          if (open) det.classList.add("cl");
          else det.open = true;
          const h = `${p.offsetHeight}px`;
          const a = { height: "0px", opacity: 0, transform: "translateY(-10px)", marginTop: "0px" };
          const b = { height: h, opacity: 1, transform: "none" };
          p.animate(open ? [b, a] : [a, b], {
            duration: 480,
            easing: "cubic-bezier(.2,.8,.2,1)",
          }).onfinish = () => {
            if (open) det.open = false;
            det.classList.remove("cl");
            delete det.dataset.busy;
          };
        });
      });
    } else if (tl) {
      tl.style.setProperty("--tp", "1");
    }
  }, []);

  return null;
}