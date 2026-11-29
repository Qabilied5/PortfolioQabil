import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { delay } from "@/lib/utils";
import { skillGroups, softSkills } from "@/data/skills";

/** Section "Keahlian": kartu hard skills per kelompok + chip soft skills. */
export default function TechStack() {
  return (
    <Section id="keahlian">
      <SectionHeading label="Keahlian" title="Alat dan kemampuan." />
      <div className="skills">
        {skillGroups.map((g, gi) => (
          <div className="card sk plain rv" style={gi ? delay(120) : undefined} key={g.title}>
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
          <Tag soft key={s}>
            {s}
          </Tag>
        ))}
      </div>
    </Section>
  );
}
