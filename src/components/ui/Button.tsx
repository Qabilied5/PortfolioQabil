import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  /** Buka di tab baru (target + rel). */
  external?: boolean;
  /** Tambahkan kelas `rv` agar muncul dengan animasi reveal. */
  reveal?: boolean;
  /** Atribut `download` untuk tautan file. */
  download?: boolean;
  style?: CSSProperties;
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  reveal = false,
  download = false,
  style,
}: Props) {
  return (
    <a
      className={cn("btn", variant === "ghost" && "ghost", reveal && "rv")}
      style={style}
      href={href}
      {...(download ? { download: true } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
