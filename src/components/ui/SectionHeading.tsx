import type { ReactNode } from "react";

type Props = {
  label: string;
  title?: ReactNode;
  lead?: ReactNode;
  /** false = tanpa kelas `rv` (dipakai saat pembungkusnya sudah `rv`). */
  reveal?: boolean;
  /** Jika diisi, heading dibungkus <div class={className}>. */
  className?: string;
};

/** Kicker (.kick) + judul (h2) + paragraf pembuka (.lead) opsional. */
export default function SectionHeading({ label, title, lead, reveal = true, className }: Props) {
  const rv = reveal ? " rv" : "";
  const body = (
    <>
      <p className={`kick${rv}`}>{label}</p>
      {title !== undefined && <h2 className={reveal ? "rv" : undefined}>{title}</h2>}
      {lead !== undefined && <p className={`lead${rv}`}>{lead}</p>}
    </>
  );

  return className ? <div className={className}>{body}</div> : body;
}
