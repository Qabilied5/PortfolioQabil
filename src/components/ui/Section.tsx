import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "./Container";
import Reveal from "@/components/animations/Reveal";

export default function Section({
  id,
  children,
  className,
  reveal = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <section id={id} className={cn("py-[var(--space-section)]", className)}>
      <Container>{reveal ? <Reveal>{children}</Reveal> : children}</Container>
    </section>
  );
}