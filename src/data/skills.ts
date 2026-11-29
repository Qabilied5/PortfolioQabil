export const stack = [
  { group: "Bahasa", items: ["Java", "JavaScript", "HTML", "CSS", "SQL"] },
  { group: "Framework dan platform", items: ["JavaFX", "Mendix"] },
  { group: "Tools", items: ["Git dan GitHub", "Visual Studio Code", "Eclipse", "XAMPP"] },
];

export const designTools = [
  { name: "Figma", short: "Fg", role: "Riset, wireframe, dan prototipe UI/UX", color: "#a259ff" },
  { name: "Adobe Photoshop", short: "Ps", role: "Konten digital dan editing gambar", color: "#31a8ff" },
  { name: "Adobe Premiere Pro", short: "Pr", role: "Penyuntingan video", color: "#ea77ff" },
  { name: "Adobe After Effects", short: "Ae", role: "Motion dan 3D tracking", color: "#9999ff" },
  { name: "Blender", short: "Bl", role: "Pemodelan 3D", color: "#ea7600" },
  { name: "Clip Studio Paint", short: "Cs", role: "Sketsa dan ilustrasi", color: "#5ec8f2" },
];

/* ------------------------------------------------------------------ */
/* Skills (database Notion "Skills": Name + Multi-select)              */
/* ------------------------------------------------------------------ */
export type SkillKind = "Hardskills" | "Softskills";

export const skills: { name: string; kind: SkillKind }[] = [
  { name: "Java", kind: "Hardskills" },
  { name: "Adaptation", kind: "Softskills" },
  { name: "Version Control (Git & GitHub)", kind: "Hardskills" },
  { name: "Visual Studio Code", kind: "Hardskills" },
  { name: "SQL", kind: "Hardskills" },
  { name: "Eclipse", kind: "Hardskills" },
  { name: "Team Work", kind: "Softskills" },
  { name: "Responsibility", kind: "Softskills" },
  { name: "Creative", kind: "Softskills" },
  { name: "Javascript", kind: "Hardskills" },
  { name: "HTML & CSS", kind: "Hardskills" },
  { name: "Figma", kind: "Hardskills" },
  { name: "Mendix", kind: "Hardskills" },
  { name: "Adobe Creative", kind: "Hardskills" },
  { name: "Blender", kind: "Hardskills" },
  { name: "Clip Studio Paint", kind: "Hardskills" },
];

/** Hardskills dikelompokkan untuk dua kartu keahlian. `note` diambil dari CV. */
export const skillGroups: { title: string; items: { name: string; note: string }[] }[] = [
  {
    title: "Desain",
    items: [
      { name: "Figma", note: "UI/UX" },
      { name: "Adobe Creative", note: "Photoshop, Premiere, After Effects" },
      { name: "Blender", note: "3D" },
      { name: "Clip Studio Paint", note: "Sketsa" },
    ],
  },
  {
    title: "Development",
    items: [
      { name: "Java", note: "Programming" },
      { name: "JavaScript", note: "Programming" },
      { name: "TypeScript", note: "Programming" },
      { name: "HTML & CSS", note: "Web Development" },
      { name: "Python", note: "Programming" },
    ],
  },
  {
    title: "Framework & Library",
    items: [
      { name: "Next.js", note: "React Framework" },
      { name: "React", note: "UI Library" },
      { name: "Tailwind CSS", note: "CSS Framework" },
      { name: "GSAP", note: "Animation" },
    ],
  },
  {
    title: "AI & Automation",
    items: [
      { name: "Ollama", note: "Local LLM" },
      { name: "ComfyUI", note: "AI Image Generation" },
      { name: "Docker", note: "Containerization" },
      { name: "PyTorch", note: "Machine Learning" },
    ],
  },
  {
    title: "Tools & Database",
    items: [
      { name: "SQL", note: "Database Query" },
      { name: "Microsoft SQL Server", note: "Database" },
      { name: "Git & GitHub", note: "Version Control" },
      { name: "Visual Studio Code", note: "Code Editor" },
      { name: "Node.js", note: "Runtime Environment" },
    ],
  },
];

export const softSkills = skills.filter((s) => s.kind === "Softskills").map((s) => s.name);
export const hardSkillCount = skills.filter((s) => s.kind === "Hardskills").length;