import Button from "@/components/ui/Button";
import { headline } from "@/data/content";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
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
            <Button href="#proyek">Lihat proyek</Button>
            <Button href="#kontak" variant="ghost">
              Hubungi saya
            </Button>
          </div>
        </div>
        <p className="hint" id="hint">
          Scroll to navigate
        </p>
      </div>
    </section>
  );
}
