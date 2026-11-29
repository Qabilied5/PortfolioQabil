import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { delay } from "@/lib/utils";
import { processSteps } from "@/data/site";

export default function Process() {
  return (
    <Section band id="proses" innerClassName="c">
      <SectionHeading
        label="Cara kerja"
        title="Dari masalah ke produk."
        lead="Empat tahap yang saya ulang di setiap proyek."
      />
      <div className="steps" style={{ textAlign: "left" }}>
        {processSteps.map((s, i) => (
          <div className="step rv" style={i ? delay(i * 100) : undefined} key={s.title}>
            <em className="grad">{String(i + 1).padStart(2, "0")}</em>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
