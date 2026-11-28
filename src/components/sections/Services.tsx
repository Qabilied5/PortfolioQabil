import { services } from "@/data/content";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
  return (
    <Section id="services" className="scroll-mt-20">
      <SectionHeading label="Layanan" title="Yang saya kerjakan" />
      <ul className="border-t border-border">
        {services.map((s, i) => (
          <li
            key={s}
            data-shrink
            className="group flex items-baseline gap-6 border-b border-border py-7 sm:gap-10 sm:py-9"
          >
            <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-3xl font-medium tracking-tight text-foreground/90 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:text-accent-soft sm:text-5xl">
              {s}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}