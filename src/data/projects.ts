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
   * 1 gambar = lebar penuh, 2 = berdampingan, 3 = tiga kolom, 4+ = gambar pertama lebar penuh.
   * `caption` opsional (teks kecil di bawah gambar).
   */
  images?: { src: string; alt?: string; caption?: string }[];
  sections?: ProjectSection[];
}

export type ProjectSection = { title: string; text: string | string[] };
export const projects: NotionProject[] = [
  { name: "Designtoria",
    languages: [], 
    roles: ["UI/UX Designer"], 
    tools: ["Figma"],
    sections: [
      { title: "Deskripsi", text: "Designtoria is a digital platform that connects users with professional interior designers, allowing them to hire design services, explore room design inspirations, and create 2D furniture layouts tailored to their needs." },
      { title: "My Role", text: ["As a UI/UX Designer, I am responsible for designing a simple and elegant interface that allows users to easily access the various features of Designtoria."] },
      { title: "Challenges", text: "Kemudahan Layouting 2D: Membuat proses penyusunan tata letak furniture mudah dipahami dan digunakan oleh pengguna awam." },
    ],
    images: [
      { src: "/images/projects/Designtoria/Screenshots 1.png", alt: "Tampilan platform Designtoria (1)" },
      { src: "/images/projects/Designtoria/screenshot 3.png", alt: "Tampilan platform Designtoria (3)" },
      { src: "/images/projects/Designtoria/screenshot 4.png", alt: "Tampilan platform Designtoria (4)" },
      { src: "/images/projects/Designtoria/screenshot 5.png", alt: "Tampilan platform Designtoria (5)" },
    ],
  },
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
  { name: "Empurau Website", 
    languages: [], 
    roles: ["UI/UX Designer"], 
    tools: ["Figma"],
    sections: [
      { title: "Project Description", text: "Empurau Website Project is a digital transformation initiative that aims to convert Empurau’s manual operational system into an integrated online platform. This website enables customers to make table reservations, book private rooms or halls, and pre-order food conveniently through their devices." },
      { title: "My Role", text: ["As a UI/UX Designer, I was responsible for designing the overall user experience and user interface for both the mobile website (user side) and the desktop admin dashboard."] },
      { title: "Challenges", text: "The main challenge was managing Empurau’s large and complex system, which involved multiple interconnected features and operational workflows. The design needed to simplify these processes while maintaining an intuitive and consistent experience across both mobile and desktop interfaces." },
    ],
    // images: [
    //   { src: "/images/projects/Empurau Website/Screenshots 1.png", alt: "Tampilan platform Empurau Website (1)" },
    //   { src: "/images/projects/Empurau Website/Screenshots 2.png", alt: "Tampilan platform Empurau Website (2)" },
    //   { src: "/images/projects/Empurau Website/Screenshots 3.png", alt: "Tampilan platform Empurau Website (3)" },
    // ]
  },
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