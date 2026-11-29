import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "./Container";

type Props = {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Latar lebar penuh: <div class="full"><div class="in">. Tanpa band: <section class="sec">. */
  band?: boolean;
  /** Kelas tambahan untuk <div class="in"> (hanya dipakai bersama `band`). */
  innerClassName?: string;
};

export default function Section({ id, className, children, band = false, innerClassName }: Props) {
  if (band) {
    return (
      <div className={cn("full", className)} id={id}>
        <Container className={innerClassName}>{children}</Container>
      </div>
    );
  }

  return (
    <section className={cn("sec", className)} id={id}>
      {children}
    </section>
  );
}
