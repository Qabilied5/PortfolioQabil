import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Konten terpusat di dalam band lebar penuh: <div class="in ...">. */
export default function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("in", className)}>{children}</div>;
}
