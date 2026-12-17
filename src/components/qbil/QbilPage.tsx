import { Fragment } from "react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Process from "@/components/sections/Process";
import TechStack from "@/components/sections/TechStack";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProjectIndex from "./ProjectIndex";
import PublicationBook from "./PublicationBook";
import PublicationMotion from "./PublicationMotion";
import { delay } from "@/lib/utils";
import { certifications, journey } from "@/data/site";
import { faq, marquee } from "@/data/content";
import { hardSkillCount, softSkills } from "@/data/skills";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publications, type Publication, type PublicationAuthor } from "@/data/publications";

/* ------------------------------------------------------------------ */
/* Section yang BELUM punya file sendiri di components/sections/.      */
/* Sementara ditaruh di sini; pindahkan utuh ke file masing-masing     */
/* (Stats, Marquee, ProjectArchive, Journey, Certificates, CvSection,  */
/* Faq) bila file-nya sudah dibuat.                                    */
/* ------------------------------------------------------------------ */

const stats = [
  { n: projects.length, label: "Proyek di Notion" },
  { n: hardSkillCount, label: "Hard skills" },
  { n: softSkills.length, label: "Soft skills" },
  { n: certifications.length, label: "Sertifikat" },
];

function Stats() {
  return (
    <Section id="angka" className="c">
      <SectionHeading
        label="Sekilas"
        title={
          <>
            Desain yang <span className="grad">terukur</span>.
          </>
        }
      />
      <div className="stats">
        {stats.map((s, i) => (
          <div className="stat rv" style={delay(i * 100)} key={s.label}>
            <b data-n={s.n}>0</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Marquee() {
  return (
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
  );
}

function ProjectArchive() {
  return (
    <Section id="arsip" className="arsip">
      <SectionHeading
        label="Arsip"
        title="Semua proyek."
        lead="Daftar lengkap proyek beserta peran dan alat yang dipakai. Pilih peran untuk menyaringnya."
      />
      <ProjectIndex projects={projects} />
    </Section>
  );
}

function Journey() {
  return (
    <Section id="jalan">
      <SectionHeading className="c" label="Perjalanan" title="Pengalaman saya." />
      <ol className="tl">
        {journey.map((j) => (
          <li className="rv" key={j.title}>
            <span className="yr">{j.year}</span>
            <h3>{j.title}</h3>
            <p>{j.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Certificates() {
  return (
    <Section band id="sertifikat" className="cert" innerClassName="c">
      <SectionHeading
        label="Sertifikat"
        title="Kredensial yang saya kumpulkan."
        lead="Dari pelatihan, kampus, kepanitiaan pemilu, sampai magang."
      />
      <ol className="cert-list">
        {certifications.map((c, i) => (
          <li className="cert-row rv" style={delay(i * 110)} key={c.name}>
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
    </Section>
  );
}

const PUBLICATIONS_CSS = `
.pubs-list{margin-top:clamp(2rem,5vw,3.5rem)}
.pub{display:grid;grid-template-columns:minmax(0,.28fr) minmax(0,1fr);gap:clamp(24px,5vw,72px);padding:clamp(30px,4.5vw,54px) 0;border-top:1px solid var(--line)}
.pub:last-child{border-bottom:1px solid var(--line)}
.pub-side{align-self:start;position:sticky;top:120px}
.pub-yr{display:block;font:700 clamp(2.8rem,5.5vw,4.4rem)/1 var(--font);letter-spacing:-.05em}
.pub-venue{display:block;margin-top:.9rem;font-size:.92rem;line-height:1.45;color:var(--mute)}
.pub-venue b{display:block;color:var(--ink);font-weight:600}
.pub-main{min-width:0}
.pub-t{font-size:clamp(1.5rem,2.8vw,2.3rem);line-height:1.14;letter-spacing:-.03em;margin:0 0 1rem;max-width:26ch}
.pub-t a{color:inherit;text-decoration:none;background:linear-gradient(var(--acc),var(--acc)) 0 100%/0 2px no-repeat;padding-bottom:3px;transition:background-size .6s cubic-bezier(.2,.8,.2,1),color .3s}
.pub-t a:hover,.pub-t a:focus-visible{background-size:100% 2px;color:var(--acc)}
.pub-au{margin:0 0 1.4rem;color:var(--mute);font-size:.98rem}
.pub-au b{color:var(--ink);font-weight:600;box-shadow:inset 0 -2px 0 color-mix(in srgb,var(--acc) 55%,transparent)}
.pub-sum{margin:0;max-width:62ch;font-size:1.08rem;line-height:1.65;color:color-mix(in srgb,var(--ink) 82%,transparent)}
.pub-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,3vw,36px);margin:2rem 0 0;padding-top:1.6rem;border-top:1px dashed var(--line)}
.pub-stats dt{display:inline-block;font:700 clamp(1.9rem,3.6vw,2.8rem)/1 var(--font);letter-spacing:-.04em}
.pub-stats dd{margin:.55rem 0 0;font-size:.88rem;line-height:1.4;color:var(--mute)}
.pub-kw{margin:1.8rem 0 0;font-size:.85rem;line-height:1.7;color:var(--mute)}
.pub-kw span+span::before{content:"\\00b7";margin:0 .6em;color:var(--acc)}
.pub-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:1.8rem}
.pub-lic{margin:1rem 0 0;font-size:.78rem;color:var(--mute)}
@media (max-width:900px){
  .pub{grid-template-columns:minmax(0,1fr);gap:18px}
  .pub-side{position:static;display:flex;align-items:baseline;gap:16px;flex-wrap:wrap}
  .pub-venue{margin-top:0}
  .pub-side .pub-book{flex-basis:100%;margin-top:.4rem}
  .pub-t{max-width:none}
}
@media (max-width:640px){
  .pub{gap:24px;padding:32px 0}
  .pub-side{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:16px}
  .pub-yr{font-size:2.6rem}
  .pub-venue{font-size:.82rem;padding-left:16px;border-left:1px solid var(--line)}
  .pub-side .pub-book{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;margin-top:24px;padding:28px 0 20px;border-radius:20px;background:color-mix(in srgb,var(--ink) 5%,transparent)}
  .pub-side .bk{--bw:min(46vw,190px)}
  .pub-t{font-size:1.45rem;line-height:1.22;text-wrap:balance}
  .pub-au{font-size:.9rem;line-height:1.6}
  .pub-sum{font-size:1rem}
  .pub-stats{grid-template-columns:1fr;gap:0;margin-top:1.5rem;padding-top:0}
  .pub-stats>div{display:grid;grid-template-columns:6.5rem minmax(0,1fr);align-items:center;gap:12px;padding:14px 0;border-bottom:1px dashed var(--line)}
  .pub-stats dt{justify-self:start;font-size:1.8rem}
  .pub-stats dd{margin:0}
  .pub-kw{margin-top:1.3rem;font-size:.8rem}
  .pub-act{flex-direction:column;align-items:stretch;gap:10px;margin-top:1.5rem}
  .pub-act>*{justify-content:center;text-align:center}
  .pub-lic{text-align:center}
}
`;

function Publications() {
  return (
    <Section id="publikasi" className="pubs">
      <style dangerouslySetInnerHTML={{ __html: PUBLICATIONS_CSS }} />
      <SectionHeading
        label="Publikasi"
        title="Publikasi saya."
        lead="Karya ilmiah yang sudah terbit. Buka PDF-nya untuk membaca artikel lengkap."
      />
      <PublicationMotion>
      <div className="pubs-list">
        {publications.map((p: Publication) => (
          <article className="pub" key={p.pageUrl}>
            <div className="pub-side">
              <span className="pub-yr grad">{p.year}</span>
              <span className="pub-venue">
                <b>{p.venue}</b>
                {p.issue}
              </span>
              <PublicationBook pub={p} />
            </div>
            <div className="pub-main">
              <h3 className="pub-t">
                <a href={p.pageUrl} target="_blank" rel="noopener noreferrer">
                  {p.title}
                </a>
              </h3>
              <p className="pub-au">
                {p.authors.map((a: PublicationAuthor, k: number) => (
                  <Fragment key={a.name}>
                    {k > 0 ? ", " : null}
                    {a.me ? <b>{a.name}</b> : a.name}
                  </Fragment>
                ))}
              </p>
              <p className="pub-sum">{p.summary}</p>
              {p.highlights && p.highlights.length > 0 ? (
                <dl className="pub-stats">
                  {p.highlights.map((h: { value: string; label: string }) => (
                    <div key={h.label}>
                      <dt className="grad">{h.value}</dt>
                      <dd>{h.label}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <p className="pub-kw" aria-label="Kata kunci">
                {p.keywords.map((k: string) => (
                  <span key={k}>{k}</span>
                ))}
              </p>
              <div className="pub-act">
                <Button reveal href={p.pdfUrl} external>
                  Baca artikel (PDF)
                </Button>
                <Button reveal variant="ghost" href={p.pageUrl} external>
                  Halaman jurnal
                </Button>
              </div>
              {p.license ? <p className="pub-lic">Lisensi {p.license}</p> : null}
            </div>
          </article>
        ))}
      </div>
      </PublicationMotion>
    </Section>
  );
}

function CvSection() {
  return (
    <Section band id="cv">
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
          <SectionHeading
            label="Resume"
            title="Kenali Saya."
            lead="CV lengkap berisi pengalaman, pendidikan, keahlian, dan sertifikasi."
          />
          <div className="cv-act">
            <Button reveal href={profile.cv} download>
              Unduh CV (PDF)
            </Button>
            <Button reveal variant="ghost" href={profile.linkedin} external>
              Lihat LinkedIn
            </Button>
          </div>
          {/* <p className="cv-file rv">{profile.cvFile}</p> */}
          <p className="cv-file rv">Qabil Putra Sandi</p>
        </div>
      </div>
    </Section>
  );
}

function Faq() {
  return (
    <Section id="faq">
      <SectionHeading className="c" label="FAQ" title="Frequently Asked Questions" />
      <div className="faq rv">
        {faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export default function QbilPage() {
  return (
    <>
      <Navbar />

      <main id="atas">
        <Hero />
        <Stats />
        <Marquee />
        <About />
        <Work />
        <ProjectArchive />
        <Process />
        <TechStack />
        <Services />
        <Journey />
        <Certificates />
        <Publications />
        <CvSection />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}