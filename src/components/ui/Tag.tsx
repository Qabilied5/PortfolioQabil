import type { ReactNode } from "react";

export default function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
      {children}
    </li>
  );
}