export const profile = {
  name: "Qabil Putra Sandi",
  brand: "Qabil",
  role: "Frontend Developer | UI/UX Designer",
  email: "qabil.work@gmail.com",
  github: "https://github.com/Qabilied5",
  linkedin: "https://linkedin.com/in/QabilSandi",
  photo: "/images/qabil-portrait.png",
  cv: "/cv/CV_Qabil_Putra_Sandi.pdf",
  cvFile: "CV_Qabil_Putra_Sandi.pdf",
};

/** Ringkasan Notion (Summary), diterjemahkan ke Bahasa Indonesia. */
export const summary =
  "Mahasiswa Sistem Informasi di BINUS University dengan minat besar pada desain dan pemrograman. " +
  "Saya memiliki dasar pemrograman yang kuat serta kemampuan di bidang desain dan pengembangan digital. " +
  "Saya senang mempelajari hal baru, dapat bekerja baik secara mandiri maupun dalam tim, dan terus berusaha " +
  "berkembang serta berkontribusi di industri digital.";

export const headline = "Driven by curiosity, exploring ideas and bringing them to life.";

export const marquee = [
  "Research",
  "Planning",
  "Design",
  "Development",
  "Testing",
  "Implementation",
  "Build",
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

/* ------------------------------------------------------------------ */
/* Proyek (database Notion "Project": Name, Languange, Project Role, Tools) */
/* ------------------------------------------------------------------ */
export interface NotionProject {
  name: string;
  languages: string[];
  roles: string[];
  tools: string[];
  /** Koleksi Notion (database "Sumber data baru" = 3D Interior). */
  collection?: string;
  liveUrl?: string;
}

export const projects: NotionProject[] = [
  { name: "Designtoria", languages: [], roles: ["UI/UX Designer"], tools: ["Figma"] },
  {
    name: "WismaDamai",
    languages: ["CSS", "HTML", "Javascript"],
    roles: ["Programming", "UI/UX Designer"],
    tools: ["Figma", "Visual Studio Code"],
    liveUrl: "https://wismadamai.com",
  },
  { name: "C\u2019Groovy", languages: [], roles: ["Programming", "UI/UX Designer"], tools: [] },
  { name: "BoxBox+", languages: [], roles: [], tools: [] },
  { name: "SmartEdu - Low Fidelity", languages: [], roles: [], tools: [] },
  {
    name: "Safelm",
    languages: ["Java"],
    roles: ["Front-End", "Programming", "UI/UX Designer"],
    tools: ["Eclipse"],
  },
  {
    name: "Kontrakan Management",
    languages: ["Java", "JavaFX", "SQL"],
    roles: ["Back-End", "Front-End", "Programming", "UI/UX Designer"],
    tools: ["Eclipse", "XAMPP"],
  },
  { name: "Socrates", languages: [], roles: ["UI/UX Designer"], tools: ["Figma"] },
  { name: "Empurau Website", languages: [], roles: ["UI/UX Designer"], tools: ["Figma"] },
  { name: "Kitchen", languages: [], roles: ["3D Design"], tools: ["Blender"], collection: "3D Interior" },
  { name: "Binus Class", languages: [], roles: ["3D Design"], tools: ["Blender"], collection: "3D Interior" },
  { name: "Livin Room", languages: [], roles: ["3D Design"], tools: ["Blender"], collection: "3D Interior" },
  {
    name: "3D Tracking Video",
    languages: [],
    roles: ["Video Editing"],
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
  },
];

/** Empat proyek yang tampil di halaman Notion "My Project" -> kartu bento. */
export const featured: { name: string; text: string; meta: string }[] = [
  {
    name: "Indotrading AI",
    text: "Website rumah sewa. UI/UX dirancang dari kebutuhan pemilik dan pengunjung, front-end responsif dengan HTML, CSS, dan JavaScript, lalu terhubung ke domain wismadamai.com.",
    meta: "Programming \u00b7 UI/UX Designer",
  },
  {
    name: "Automation Project",
    text: "Proyek dengan peran programming dan perancangan UI/UX.",
    meta: "Programming \u00b7 UI/UX Designer",
  },
  {
    name: "AI Project",
    text: "Proyek berbasis Java yang dikerjakan di Eclipse, mencakup front-end, programming, dan UI/UX.",
    meta: "Java \u00b7 Front-End \u00b7 UI/UX",
  },
  {
    name: "Qrents - Financial Management",
    text: "Aplikasi manajemen kontrakan dengan Java, JavaFX, dan SQL. Mengerjakan back-end, front-end, dan desain UI/UX.",
    meta: "Java \u00b7 JavaFX \u00b7 SQL",
  },
];

/* ------------------------------------------------------------------ */
/* Sertifikat (Notion: 3 nama; CV: penerbit, tahun, dan 2 tambahan)    */
/* ------------------------------------------------------------------ */
export const certifications = [
  { name: "Web Developer Series 11.0 - Frontend", issuer: "dibimbing.id", year: "2025" },
  { name: "DSF37 - UI/UX Design", issuer: "dibimbing.id", year: "2025" },
  { name: "BASIC 2024 Certificate", issuer: "BINUS University", year: "2025" },
  {
    name: "Sertifikat Magang PT. Fadira Surya Indonesia",
    issuer: "PT. Fadira Surya Indonesia",
    year: "2021",
  },
  {
    name: "Indotrading AI - UI/UX Designer - Upcoming",
    issuer: "Upcoming",
    year: "Upcoming",
  },
];

/* ------------------------------------------------------------------ */
/* Layanan, proses, perjalanan, FAQ (diturunkan dari CV dan proyek)    */
/* ------------------------------------------------------------------ */
export const services = [
  { icon: "\u25e7", title: "Desain UI/UX", text: "Riset, wireframe, dan prototipe interaktif di Figma." },
  { icon: "\u2756", title: "Pengembangan front-end", text: "Antarmuka responsif dengan HTML, CSS, dan JavaScript." },
  { icon: "\u25ce", title: "Aplikasi Java dan SQL", text: "Aplikasi dengan Java, JavaFX, dan database SQL." },
  {
    icon: "\u25c8",
    title: "Video dan konten digital",
    text: "Penyuntingan video dan konten dengan Premiere Pro, After Effects, dan Photoshop.",
  },
];

export const processSteps = [
  { title: "Riset", text: "Mengumpulkan kebutuhan pengguna dan klien sebelum mulai mendesain." },
  { title: "Desain", text: "Wireframe dan prototipe interaktif di Figma." },
  { title: "Kode", text: "Implementasi front-end dengan HTML, CSS, dan JavaScript." },
  { title: "Rilis", text: "Revisi berdasarkan masukan, lalu deployment ke domain resmi." },
];

export const journey = [
  {
    year: "Okt 2021",
    title: "Designer - Fadira Surya Indonesia",
    text: "Membuat dan mengelola konten pemasaran digital dengan Adobe Creative Suite untuk kampanye di media sosial.",
  },
  {
    year: "Feb 2026",
    title: "UI/UX Designer & FullStack - Indotrading",
    text: "merancang design, membangun front-end, back-end",
  },
  {
    year: "Feb 2024 - Present",
    title: "Mengembangkan Proyek Pribadi",
    text: "Mulai dari pengembangan website, aplikasi, hingga eksplorasi AI dan otomasi. Fokus pada pengembangan keterampilan di bidang desain dan pemrograman.",
  },
];


export const faq = [
  {
    q: "Are you open to freelance projects or collaborations?",
    a: "I'm open to new projects and collaborations, particularly those involving digital design and development. Feel free to reach out via email to discuss your ideas.",
  },
  {
    q: "Can you handle both design and website development?",
    a: "Yes. I enjoy working across different stages of a project, from shaping the initial concept and designing the interface to bringing it to life through development.",
  },
  {
    q: "What kind of projects have you worked on?",
    a: "My work spans websites, desktop applications, UI/UX projects, and 3D visualizations. You can explore some of them in the projects section.",
  },
  {
    q: "What is your approach to working on a project?",
    a: "I start by understanding the goals and requirements, then move into planning, design, and development. Each stage is refined along the way to ensure the final result meets its intended purpose.",
  },
];

