import { designTools } from "@/data/skills";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import Parallax from "@/components/animations/Parallax";
import ImageReveal from "@/components/animations/ImageReveal";

// Placeholder visuals. Replace the inner <div> with a real image (e.g. next/image with fill).
const showcase = [
  { label: "Mockup 01", className: "aspect-[4/5]", distance: 50 },
  { label: "Mockup 02", className: "aspect-[4/5] md:mt-24", distance: -50 },
];

export default function Design() {
  return (
    <Section id="design" className="scroll-mt-20">
      <SectionHeading label="Desain" title="Dari wireframe sampai aset visual." />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {designTools.map((t, i) => (
          <li key={t.name} data-shrink>
            <Reveal variant="scale" delay={(i % 3) * 0.1}>
              <div className="flex items-center gap-5 rounded-3xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/60">
                <div
                  className="flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 font-mono text-2xl font-bold"
                  style={{ color: t.color, borderColor: t.color, backgroundColor: `${t.color}1a` }}
                  aria-hidden
                >
                  {t.short}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="mt-1 text-sm text-muted">{t.role}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-24 grid gap-8 md:grid-cols-2">
        {showcase.map((s) => (
          <Parallax key={s.label} distance={s.distance}>
            <ImageReveal className={s.className}>
              <div className="flex size-full items-end bg-linear-to-br from-surface-elevated via-surface to-accent-deep/50 p-6 font-mono text-sm text-foreground/60">
                {s.label}
              </div>
            </ImageReveal>
          </Parallax>
        ))}
      </div>
    </Section>
  );
}