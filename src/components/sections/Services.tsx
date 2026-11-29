import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { delay } from "@/lib/utils";
import { services } from "@/data/site";

export default function Services() {
  return (
    <Section band id="layanan" innerClassName="c">
      <SectionHeading label="Layanan" title="Yang bisa saya bantu." />
      <div className="svc" style={{ textAlign: "left" }}>
        {services.map((s, i) => (
          <div className="card rv" style={i % 3 ? delay((i % 3) * 100) : undefined} key={s.title}>
            <div className="ico">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
