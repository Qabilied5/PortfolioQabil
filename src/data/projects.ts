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
  /**
   * Gambar untuk detail di arsip (taruh file di /public, mis. /public/images/archive/...).
   * 1 gambar = lebar penuh, 2 = berdampingan, 3 = tiga kolom, 4+ = gambar pertama lebar penuh.
   * `caption` opsional (teks kecil di bawah gambar).
   */
  images?: { src: string; alt?: string; caption?: string }[];
}

export const projects: NotionProject[] = [
  { name: "Designtoria", languages: [], roles: ["UI/UX Designer"], tools: ["Figma"] },
  {
    name: "WismaDamai",
    languages: ["CSS", "HTML", "Javascript"],
    roles: ["Programming", "UI/UX Designer"],
    tools: ["Figma", "Visual Studio Code"],
    liveUrl: "https://wismadamai.com",
    images: [
      { src: "/images/projects/IndotradingAI/dummy1.png", alt: "Tampilan platform Indotrading AI (2)" },
      { src: "/images/projects/IndotradingAI/dummy1.png", alt: "Tampilan platform Indotrading AI (3)" },
      { src: "/images/projects/IndotradingAI/dummy1.png", alt: "Tampilan platform Indotrading AI (4)" },
    ],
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
    text: "AI-powered business management dashboard featuring CRM, chatbot integration, lead management, sales pipelines, appointment scheduling, and analytics. Built with Next.js and TypeScript.",
    meta: "Programming \u00b7 UI/UX Designer",
  },
  {
    name: "Workflow Automation System",
    text: "Automasi Pekerjaan Repetitive",
    meta: "Programming \u00b7 UI/UX Designer",
  },
  {
    name: "AI Project",
    text: "Proyek berbasis Java yang dikerjakan di Eclipse, mencakup front-end, programming, dan UI/UX.",
    meta: "Java \u00b7 Front-End \u00b7 UI/UX",
  },
  {
    name: "Qrents - Financial Management",
    text: "Property management platform for managing rental properties, tenants, financial transactions, and performance analytics through an integrated dashboard.",
    meta: "Programming \u00b7 UI/UX \u00b7 Data Management",
  },
];