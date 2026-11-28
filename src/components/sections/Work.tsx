import { projects } from "@/data/projects";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import TransitionLink from "@/components/ui/TransitionLink";
import ProjectVisual from "@/components/ui/ProjectVisual";
import Tag from "@/components/ui/Tag";

export default function Work() {
  return (
    <Section id="work" className="scroll-mt-20">
      <SectionHeading label="Karya" title="Proyek pilihan" />
      <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.slug} data-shrink>
            <TransitionLink href={`/projects/${p.slug}`} className="group block">
              <article>
                <ProjectVisual index={i} />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent-soft">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              </article>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}