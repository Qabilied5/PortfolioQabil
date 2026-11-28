import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300",
        variant === "primary"
          ? "bg-accent text-white shadow-glow hover:bg-accent-soft hover:text-black"
          : "border border-border bg-surface/60 hover:border-accent hover:text-accent-soft",
        className,
      )}
    >
      {children}
      {external && <ArrowUpRight size={16} aria-hidden />}
    </a>
  );
}