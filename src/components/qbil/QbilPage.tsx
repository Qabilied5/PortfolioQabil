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
import { delay } from "@/lib/utils";
import { certifications, journey } from "@/data/site";
import { faq, marquee } from "@/data/content";
import { hardSkillCount, softSkills } from "@/data/skills";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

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
        <CvSection />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
