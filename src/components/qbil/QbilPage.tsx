import { Fragment } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Nav from "./Nav";
import ProjectIndex from "./ProjectIndex";
import {
  certifications,
  faq,
  featured,
  hardSkillCount,
  headline,
  journey,
  marquee,
  processSteps,
  profile,
  projects,
  services,
  skillGroups,
  softSkills,
  summary,
} from "@/data/notion";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const stats = [
  { n: projects.length, label: "Proyek di Notion" },
  { n: hardSkillCount, label: "Hard skills" },
  { n: softSkills.length, label: "Soft skills" },
  { n: certifications.length, label: "Sertifikat" },
];

const tileArt = ["s1", "s2", "s3", "s4"];

export default function QbilPage() {
  return (
    <>
      <Nav />

      <main id="atas">
        <section className="hero" id="hero">
          <div className="stick">
            <div className="selbox" id="box">
              <span className="lab" id="lab">
                Heading 1
              </span>
              <b className="h a" />
              <b className="h b" />
              <b className="h c" />
              <b className="h d" />
              <p className="eyebrow">
                {profile.name} &middot; {profile.role}
              </p>
              <h1 id="h1">{headline}</h1>
              <div className="hero-cta">
                <a className="btn" href="#proyek">
                  Lihat proyek
                </a>
                <a className="btn ghost" href="#kontak">
                  Hubungi saya
                </a>
              </div>
            </div>
            <p className="hint" id="hint">
              Scroll to navigate
            </p>
          </div>
        </section>

        <section className="sec c" id="angka">
          <p className="kick rv">Sekilas</p>
          <h2 className="rv">
            Desain yang <span className="grad">terukur</span>.
          </h2>
          <div className="stats">
            {stats.map((s, i) => (
              <div className="stat rv" style={d(i * 100)} key={s.label}>
                <b data-n={s.n}>0</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="mq" aria-hidden="true">
          <div className="mq-t">
            {marquee.map((m) => (
              <Fragment key={m}>
                <span>{m}</span>
                <i>&#10022;</i>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="full" id="tentang">
          <div className="in">
            <div className="split">
              <div className="rv">
                <p className="kick">Tentang saya</p>
                <h2>Mengubah alur rumit menjadi layar yang jelas.</h2>
                <p className="lead">{summary}</p>
              </div>
              <div className="card profile rv" style={d(150)}>
                <div>
                  <span>Nama</span>
                  <b>{profile.name}</b>
                </div>
                <div>
                  <span>Peran</span>
                  <b>{profile.role}</b>
                </div>
                <div>
                  <span>Kampus</span>
                  <b>BINUS University &middot; 2023 - 2027</b>
                </div>
                <div>
                  <span>Fokus</span>
                  <b>UI/UX &middot; Front-end &middot; Java &amp; SQL</b>
                </div>
                <div>
                  <span>Latar</span>
                  <b>SMK 67 Jakarta &middot; Animasi</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="sec" id="proyek">
          <p className="kick rv">Karya</p>
          <h2 className="rv">Top Project.</h2>
          <p className="lead rv">Empat proyek pilihan dari portofolio saya.</p>
          <div className="bento">
            {featured.map((f, i) => (
              <article className={`tile t${i + 1} rv`} style={i % 2 ? d(100) : undefined} key={f.name}>
                <div className={`art ${tileArt[i]}`}>
                  <i />
                  <i />
                  <i />
                  <u />
                </div>
                <div className="txt">
                  <h3>{f.name}</h3>
                  <p>{f.text}</p>
                  <p className="m">{f.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec arsip" id="arsip">
          <p className="kick rv">Arsip</p>
          <h2 className="rv">Semua proyek.</h2>
          <p className="lead rv">
            Daftar lengkap proyek beserta peran dan alat yang dipakai. Pilih peran untuk menyaringnya.
          </p>
          <ProjectIndex projects={projects} />
        </section>

        <div className="full" id="proses">
          <div className="in c">
            <p className="kick rv">Cara kerja</p>
            <h2 className="rv">Dari masalah ke produk.</h2>
            <p className="lead rv">Empat tahap yang saya ulang di setiap proyek.</p>
            <div className="steps" style={{ textAlign: "left" }}>
              {processSteps.map((s, i) => (
                <div className="step rv" style={i ? d(i * 100) : undefined} key={s.title}>
                  <em className="grad">{String(i + 1).padStart(2, "0")}</em>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="sec" id="keahlian">
          <p className="kick rv">Keahlian</p>
          <h2 className="rv">Alat dan kemampuan.</h2>
          <div className="skills">
            {skillGroups.map((g, gi) => (
              <div className="card sk plain rv" style={gi ? d(120) : undefined} key={g.title}>
                <h3>{g.title}</h3>
                {g.items.map((it) => (
                  <div className="row" key={it.name}>
                    <span>{it.name}</span>
                    <span>{it.note}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="kick rv" style={{ marginTop: "2.4rem", marginBottom: 0 }}>
            Soft skills
          </p>
          <div className="chips">
            {softSkills.map((s) => (
              <span className="chip soft" key={s}>
                {s}
              </span>
            ))}
          </div>
        </section>

        <div className="full" id="layanan">
          <div className="in c">
            <p className="kick rv">Layanan</p>
            <h2 className="rv">Yang bisa saya bantu.</h2>
            <div className="svc" style={{ textAlign: "left" }}>
              {services.map((s, i) => (
                <div className="card rv" style={i % 3 ? d((i % 3) * 100) : undefined} key={s.title}>
                  <div className="ico">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="sec" id="jalan">
          <div className="c">
            <p className="kick rv">Perjalanan</p>
            <h2 className="rv">Pengalaman saya.</h2>
          </div>
          <ol className="tl">
            {journey.map((j) => (
              <li className="rv" key={j.title}>
                <span className="yr">{j.year}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="full cert" id="sertifikat">
          <div className="in c">
            <p className="kick rv">Sertifikat</p>
            <h2 className="rv">Kredensial yang saya kumpulkan.</h2>
            <p className="lead rv">
              Dari pelatihan, kampus, kepanitiaan pemilu, sampai magang.
            </p>
            <ol className="cert-list">
              {certifications.map((c, i) => (
                <li className="cert-row rv" style={d(i * 110)} key={c.name}>
                  <span className="cert-seal" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
                    </svg>
                  </span>
                  <div className="cert-tx">
                    <h3>{c.name}</h3>
                    <p>{c.issuer}</p>
                  </div>
                  <span className="cert-yr">{c.year}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="full" id="cv">
          <div className="in">
            <div className="cvgrid">
              <div className="cv-photo">
                <div className="cv-frame rv">
                  <span className="cv-ring" aria-hidden="true" />
                  <div className="cv-img">
                    <Image
                      src={profile.photo}
                      alt={`Foto ${profile.name}`}
                      width={768}
                      height={767}
                      sizes="(max-width: 900px) 80vw, 420px"
                    />
                  </div>
                </div>
                <div className="cv-badge a rv">
                  <span>
                    <b>BINUS University</b>
                    Sistem Informasi &middot; 2023 - 2027
                  </span>
                </div>
                <div className="cv-badge b rv">
                  <span>
                    <b>3,5 Tahun</b>
                    Lulus dengan &middot; GPA 3.7
                  </span>
                </div>
              </div>
              <div className="cv-info">
                <p className="kick rv">Resume</p>
                <h2 className="rv">Kenali Saya.</h2>
                <p className="lead rv">
                  CV lengkap berisi pengalaman, pendidikan, keahlian, dan sertifikasi.
                </p>
                <div className="cv-act">
                  <a className="btn rv" href={profile.cv} download>
                    Unduh CV (PDF)
                  </a>
                  <a className="btn ghost rv" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    Lihat LinkedIn
                  </a>
                </div>
                {/* <p className="cv-file rv">{profile.cvFile}</p> */}
                <p className="cv-file rv">Qabil Putra Sandi</p>
              </div>
            </div>
          </div>
        </div>

        <section className="sec" id="faq">
          <div className="c">
            <p className="kick rv">FAQ</p>
            <h2 className="rv">Pertanyaan umum.</h2>
          </div>
          <div className="faq rv">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="sec c" id="kontak">
          <p className="cta rv">
            Have a <span className="grad">project</span> in mind?.
          </p>
          <a
            className="btn rv"
            style={{ marginTop: "2.2rem", fontSize: "1.1rem", padding: "15px 32px" }}
            href={`mailto:${profile.email}`}
          >
            Let me know
          </a>
          <div className="links rv">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </section>
      </main>
      <footer>&copy; 2026 {profile.name}</footer>
    </>
  );
}
