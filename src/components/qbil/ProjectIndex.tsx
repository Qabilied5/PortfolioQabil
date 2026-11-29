"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { NotionProject } from "@/data/projects";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Arsip semua proyek dari database Notion, dengan filter peran.
 * Semua baris selalu ada di DOM; filter hanya menutup/membuka pembungkusnya,
 * jadi animasi reveal dari Effects tetap utuh.
 */
export default function ProjectIndex({ projects }: { projects: NotionProject[] }) {
  const roles = useMemo(() => {
    const seen: string[] = [];
    projects.forEach((p) => p.roles.forEach((r) => !seen.includes(r) && seen.push(r)));
    return seen;
  }, [projects]);

  const [role, setRole] = useState("Semua");
  const shown = role === "Semua" ? projects.length : projects.filter((p) => p.roles.includes(role)).length;

  return (
    <>
      <div className="pj-bar" role="group" aria-label="Filter proyek berdasarkan peran">
        {["Semua", ...roles].map((r) => (
          <button
            key={r}
            type="button"
            className="pj-pill"
            aria-pressed={role === r}
            onClick={() => setRole(r)}
          >
            {r}
            <b>{r === "Semua" ? projects.length : projects.filter((p) => p.roles.includes(r)).length}</b>
          </button>
        ))}
      </div>
      <p className="pj-count" aria-live="polite">
        Menampilkan {shown} dari {projects.length} proyek
      </p>

      <ul className="pj-list">
        {projects.map((p, i) => {
          const on = role === "Semua" || p.roles.includes(role);
          return (
            <li key={p.name} className={on ? "pj-wrap" : "pj-wrap off"} aria-hidden={!on}>
              <article className="pj rv" style={delay((i % 6) * 70)}>
                <div className="pj-in">
                  <span className="pj-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="pj-t">
                    {p.name}
                    {p.collection ? <small>{p.collection}</small> : null}
                  </h3>
                  <div className="pj-tags">
                    {p.roles.length ? p.roles.map((r) => <span key={r}>{r}</span>) : <em>&mdash;</em>}
                  </div>
                  <div className="pj-meta">
                    {p.languages.length ? (
                      <p>
                        <em>Bahasa</em>
                        {p.languages.join(" \u00b7 ")}
                      </p>
                    ) : null}
                    {p.tools.length ? (
                      <p>
                        <em>Tools</em>
                        {p.tools.join(" \u00b7 ")}
                      </p>
                    ) : null}
                  </div>
                  {p.liveUrl ? (
                    <a
                      className="pj-go"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buka ${p.name}`}
                      tabIndex={on ? 0 : -1}
                    >
                      &#8599;
                    </a>
                  ) : (
                    <span className="pj-go-empty" aria-hidden="true" />
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </>
  );
}
