import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { delay } from "@/lib/utils";
import { profile } from "@/data/profile";
import { summary } from "@/data/content";

export default function About() {
  return (
    <Section band id="tentang">
      <div className="split">
        <div className="rv">
          <SectionHeading
            reveal={false}
            label="Tentang saya"
            title="Mengubah alur rumit menjadi layar yang jelas."
            lead={summary}
          />
        </div>
        <div className="card profile rv" style={delay(150)}>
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
    </Section>
  );
}
