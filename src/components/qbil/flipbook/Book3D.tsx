"use client";

import { useMemo, type Ref } from "react";
import { coverMarkup, type BookMeta } from "./cover";

/**
 * Buku tertutup berbentuk CSS 3D (sampul, punggung, tepi halaman). Dipakai di dua tempat dengan
 * markup yang sama persis: di section (diam/miring) dan sebagai "buku terbang" di viewer,
 * supaya transisi buka/tutup tidak terlihat meloncat.
 */
export default function Book3D({ meta, tiltRef, tilted = false }: { meta: BookMeta; tiltRef?: Ref<HTMLDivElement>; tilted?: boolean }) {
  const front = useMemo(() => coverMarkup(meta), [meta]);
  return (
    <div ref={tiltRef} className={tilted ? "bk3d bk3d-tilt" : "bk3d"}>
      <span className="bk3d-back" />
      <span className="bk3d-spine" />
      <span className="bk3d-edge" />
      <span className="bk3d-top" />
      <span className="bk3d-bottom" />
      <span className="bk3d-front" dangerouslySetInnerHTML={{ __html: front }} />
    </div>
  );
}
