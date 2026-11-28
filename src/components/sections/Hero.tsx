import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import LineReveal from "@/components/animations/LineReveal";

export default function Hero() {
  const lines = profile.role.split("|").map((s) => s.trim());

  return (
    <Section
      reveal={false}
      className="relative isolate flex min-h-svh items-center overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[150px]"
      />
      <LineReveal>
        <p data-fade className="mb-8 flex items-center gap-3 font-mono text-sm text-accent-soft">
          <span aria-hidden className="size-2 rounded-full bg-accent shadow-glow" />
          {profile.name}
        </p>
        <h1 className="text-[clamp(3.25rem,10.5vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.1em]">
              <span
                data-line
                className={
                  i === 0
                    ? "block"
                    : "block w-fit bg-linear-to-r from-accent-soft via-accent to-accent-deep bg-clip-text text-transparent"
                }
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p data-fade className="mt-10 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          {profile.bio}
        </p>
        <div data-fade className="mt-10 flex flex-wrap gap-4">
          <Button href="#work">Lihat karya</Button>
          <Button href={`mailto:${profile.email}`} variant="ghost">
            Hubungi saya
          </Button>
        </div>
        <p
          data-fade
          className="mt-20 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted"
        >
          <span aria-hidden className="h-px w-10 bg-border" />
          Scroll
        </p>
      </LineReveal>
    </Section>
  );
}