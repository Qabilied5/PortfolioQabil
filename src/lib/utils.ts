import type { CSSProperties } from "react";

/** Join class names, ignoring falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Inline style that sets the reveal-delay custom property (--d) read by the CSS and Effects. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
