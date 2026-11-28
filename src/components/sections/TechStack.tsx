import { stack } from "@/data/skills";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import Stagger from "@/components/animations/Stagger";

export default function TechStack() {
  return (
    <Section id="stack" className="scroll-mt-20">
      <SectionHeading label="Stack" title="Bahasa dan tools yang saya pakai." />
      <div className="border-t border-border">
        {stack.map((g) => (
          <Reveal key={g.group} variant="left">
            <div data-shrink className="grid gap-6 border-b border-border py-8 md:grid-cols-[12rem_1fr] md:py-10">
              <p className="font-mono text-sm text-accent-soft">{g.group}</p>
              <Stagger>
                <ul className="flex flex-wrap gap-3">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      data-stagger
                      className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm transition-colors duration-300 hover:border-accent hover:text-accent-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Stagger>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}