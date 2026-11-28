import { profile } from "@/data/profile";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CopyEmailButton from "@/components/ui/CopyEmailButton";

export default function Contact() {
  return (
    <Section id="contact" className="scroll-mt-20">
      <div
        data-shrink
        className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-32 -z-10 size-[28rem] rounded-full bg-accent/25 blur-[120px]"
        />
        <SectionHeading label="Kontak" title="Mari bekerja sama." />
        <a
          href={`mailto:${profile.email}`}
          className="block break-all text-2xl font-medium tracking-tight transition-colors hover:text-accent-soft sm:text-4xl lg:text-6xl"
        >
          {profile.email}
        </a>
        <div className="mt-12 flex flex-wrap gap-4">
          <CopyEmailButton email={profile.email} />
          {profile.socials.map((s) => (
            <Button key={s.label} href={s.href} variant="ghost" external>
              {s.label}
            </Button>
          ))}
        </div>
      </div>
    </Section>
  );
}