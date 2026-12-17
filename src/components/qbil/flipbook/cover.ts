/* Markup sampul, sampul belakang, dan halaman penutup. Hanya <span> supaya valid di dalam <button>. */

export interface BookMeta {
  title: string;
  authors: string[];
  /** Nama pemilik portofolio (ditampilkan di sampul belakang). */
  owner: string;
  venue: string;
  issue: string;
  year: number;
  license?: string;
}

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ESC[c]);

export function coverMarkup(m: BookMeta): string {
  return (
    `<span class="bkc">` +
    `<span class="bkc-venue">${esc(m.venue)}</span>` +
    `<span class="bkc-rule"></span>` +
    `<span class="bkc-title">${esc(m.title)}</span>` +
    `<span class="bkc-au">${m.authors.map(esc).join(" &middot; ")}</span>` +
    `<span class="bkc-foot"><span>${esc(m.issue)}</span><span>${m.year}</span></span>` +
    `</span>`
  );
}

export function backMarkup(m: BookMeta): string {
  const initials = m.owner
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  return (
    `<span class="bkc bkc-back">` +
    `<span class="bkc-mono">${esc(initials)}</span>` +
    `<span class="bkc-rule"></span>` +
    `<span class="bkc-au bkc-center">Publikasi &middot; ${esc(m.owner)}</span>` +
    `</span>`
  );
}

/** "Jovita Junilla" -> "Junilla, J." */
function apaName(full: string): string {
  const parts = full.trim().split(/\s+/);
  const last = parts[parts.length - 1];
  const initials = parts
    .slice(0, -1)
    .map((p) => `${p[0].toUpperCase()}.`)
    .join(" ");
  return initials ? `${last}, ${initials}` : last;
}

export function citation(m: BookMeta): string {
  const names = m.authors.map(apaName);
  const who = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}` : names[0];
  const vol = /Vol\.?\s*(\d+)\s*No\.?\s*(\d+)/i.exec(m.issue);
  const issue = vol ? `${vol[1]}(${vol[2]})` : m.issue;
  return `${who} (${m.year}). ${m.title}. <i>${esc(m.venue)}</i>, ${esc(issue)}.`;
}

export function colophonMarkup(m: BookMeta): string {
  /* citation() sudah meng-escape bagian yang perlu; nama penulis di-escape di sini. */
  const safe = citation({ ...m, authors: m.authors.map(esc), title: esc(m.title) });
  return (
    `<div class="bkp">` +
    `<p class="bkp-k">Kutipan</p>` +
    `<p class="bkp-t">${safe}</p>` +
    (m.license ? `<p class="bkp-l">Lisensi ${esc(m.license)}</p>` : "") +
    `</div>`
  );
}
