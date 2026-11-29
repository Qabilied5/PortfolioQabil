import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Chip kecil (.chip). `soft` = varian aksen untuk soft skills. */
export default function Tag({ children, soft = false }: { children: ReactNode; soft?: boolean }) {
  return <span className={cn("chip", soft && "soft")}>{children}</span>;
}
