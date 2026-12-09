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
    name: "Workflow Automation System",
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