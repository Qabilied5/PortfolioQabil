import TextReveal from "@/components/animations/TextReveal";

export default function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div data-shrink className="mb-14 sm:mb-20">
      <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent-soft">
        <span aria-hidden className="h-px w-8 bg-accent" />
        {label}
      </p>
      <h2 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
        <TextReveal text={title} />
      </h2>
    </div>
  );
}