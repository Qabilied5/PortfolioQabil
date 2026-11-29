import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <Section id="kontak" className="c">
      <p className="cta rv">
        Have a <span className="grad">project</span> in mind?.
      </p>
      <Button
        reveal
        style={{ marginTop: "2.2rem", fontSize: "1.1rem", padding: "15px 32px" }}
        href={`mailto:${profile.email}`}
      >
        Let me know
      </Button>
      <div className="links rv">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </Section>
  );
}
