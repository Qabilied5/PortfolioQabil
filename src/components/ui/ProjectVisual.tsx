import { cn } from "@/lib/utils";

/** Placeholder visual for a project. Replace with a real image or video later. */
export default function ProjectVisual({ index, className }: { index: number; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-video items-end justify-between overflow-hidden rounded-3xl border border-border bg-linear-to-br from-surface-elevated via-surface to-accent-deep/40 p-6 transition-all duration-500 group-hover:border-accent/60 group-hover:shadow-glow sm:p-8",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute -right-12 -top-12 size-56 rounded-full bg-accent/30 blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100"
      />
      <span className="relative font-mono text-5xl text-foreground/25 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 sm:text-6xl">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}