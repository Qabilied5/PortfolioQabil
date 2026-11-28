import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import TransitionLink from "@/components/ui/TransitionLink";
import ProjectVisual from "@/components/ui/ProjectVisual";
import Tag from "@/components/ui/Tag";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Section className="min-h-svh !pt-32 sm:!pt-40">
      <TransitionLink
        href="/#work"
        className="mb-14 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-soft"
      >
        <ArrowLeft size={16} aria-hidden />
        Semua karya
      </TransitionLink>

      <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1] tracking-[-0.03em] sm:text-7xl">
        {project.title}
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
        {project.description}
      </p>

      <ul className="mt-8 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>

      {(project.liveUrl || project.repoUrl) && (
        <div className="mt-10 flex flex-wrap gap-4">
          {project.liveUrl && (
            <Button href={project.liveUrl} external>
              Lihat situs
            </Button>
          )}
          {project.repoUrl && (
            <Button href={project.repoUrl} variant="ghost" external>
              Repositori
            </Button>
          )}
        </div>
      )}

      <ProjectVisual index={index} className="mt-16" />

      <div className="mt-24 border-t border-border pt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">Proyek berikutnya</p>
        <TransitionLink
          href={`/projects/${next.slug}`}
          className="mt-4 inline-block text-4xl font-semibold tracking-tight transition-colors hover:text-accent-soft sm:text-6xl"
        >
          {next.title}
        </TransitionLink>
      </div>
    </Section>
  );
}