import { about } from "@/data/content";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <Section id="about" className="scroll-mt-20">
      <SectionHeading label="Tentang" title="Desain dan kode, satu alur kerja." />
      <div className="max-w-3xl space-y-8">
        {about.map((p, i) => (
          <p
            key={p}
            data-shrink
            className={
              i === 0
                ? "text-2xl leading-snug sm:text-3xl"
                : "text-lg leading-relaxed text-muted sm:text-xl"
            }
          >
            {p}
          </p>
        ))}
      </div>
    </Section>
  );
}