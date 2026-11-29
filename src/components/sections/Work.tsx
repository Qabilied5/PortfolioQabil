import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectVisual from "@/components/ui/ProjectVisual";
import { delay } from "@/lib/utils";
import ProjectPopup from "@/components/qbil/ProjectPopup";
import { featured } from "@/data/projects";

export default function Work() {
  return (
    <Section id="proyek">
      <SectionHeading label="Karya" title="Top Project." lead="Empat proyek pilihan dari portofolio saya." />
      <div className="bento">
        {featured.map((f, i) => (
          <article
            className={`tile t${i + 1} rv`}
            style={i % 2 ? delay(100) : undefined}
            key={f.name}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`Buka detail ${f.name}`}
            data-project={i}
          >
            <ProjectVisual index={i} />
            <div className="txt">
              <h3>{f.name}</h3>
              <p>{f.text}</p>
              <p className="m">{f.meta}</p>
            </div>
          </article>
        ))}
      </div>
      <ProjectPopup projects={featured} />
    </Section>
  );
}
