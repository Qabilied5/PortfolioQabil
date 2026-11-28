/**
 * Data portofolio yang bersumber dari export Notion (NOTION_PORTFOLIO_DATA.zip):
 *  - halaman "Qabil Putra Sandi"  -> ringkasan, daftar skill, proyek, sertifikasi
 *  - CSV Skills / Project / My Certification and Credentials / 3D Interior
 *  - CV_Qabil_Putra_Sandi.pdf     -> pendidikan, pengalaman, penerbit & tahun sertifikat
 * Tidak ada angka atau testimoni karangan: semua nilai di bawah ini berasal dari sumber tersebut.
 */

export const profile = {
  name: "Qabil Putra Sandi",
  brand: "Qbil",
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
  "Saya mahasiswa Sistem Informasi di BINUS University dengan minat besar pada desain dan pemrograman. " +
  "Saya memiliki dasar pemrograman yang kuat serta kemampuan di bidang desain dan pengembangan digital. " +
  "Saya senang mempelajari hal baru, dapat bekerja baik secara mandiri maupun dalam tim, dan terus berusaha " +
  "berkembang serta berkontribusi di industri digital.";

export const headline = "Saya merancang antarmuka yang terasa natural dan enak dipakai.";

export const marquee = ["Riset", "Wireframe", "Prototipe", "Front-end", "Java", "3D", "Motion"];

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
    title: "Teknis",
    items: [
      { name: "Java", note: "Bahasa" },
      { name: "Javascript", note: "Bahasa" },
      { name: "HTML & CSS", note: "Bahasa" },
      { name: "SQL", note: "Bahasa" },
      { name: "Git & GitHub", note: "Version control" },
      { name: "Mendix", note: "Low-code" },
      { name: "Visual Studio Code", note: "Editor" },
      { name: "Eclipse", note: "IDE Java" },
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
    name: "WismaDamai",
    text: "Website rumah sewa. UI/UX dirancang dari kebutuhan pemilik dan pengunjung, front-end responsif dengan HTML, CSS, dan JavaScript, lalu terhubung ke domain wismadamai.com.",
    meta: "Programming \u00b7 UI/UX Designer",
  },
  {
    name: "C\u2019Groovy",
    text: "Proyek dengan peran programming dan perancangan UI/UX.",
    meta: "Programming \u00b7 UI/UX Designer",
  },
  {
    name: "Safelm",
    text: "Proyek berbasis Java yang dikerjakan di Eclipse, mencakup front-end, programming, dan UI/UX.",
    meta: "Java \u00b7 Front-End \u00b7 UI/UX",
  },
  {
    name: "Kontrakan Management",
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
    name: "Kelompok Penyelenggara Pemungutan Suara",
    issuer: "Komisi Pemilihan Umum Republik Indonesia (KPURI)",
    year: "2024",
  },
  {
    name: "Sertifikat Magang PT. Fadira Surya Indonesia",
    issuer: "PT. Fadira Surya Indonesia",
    year: "2021",
  },
];

/* ------------------------------------------------------------------ */
/* Layanan, proses, perjalanan, FAQ (diturunkan dari CV dan proyek)    */
/* ------------------------------------------------------------------ */
export const services = [
  { icon: "\u25e7", title: "Desain UI/UX", text: "Riset, wireframe, dan prototipe interaktif di Figma." },
  { icon: "\u2756", title: "Pengembangan front-end", text: "Antarmuka responsif dengan HTML, CSS, dan JavaScript." },
  { icon: "\u25ce", title: "Aplikasi Java dan SQL", text: "Aplikasi dengan Java, JavaFX, dan database SQL." },
  { icon: "\u25d0", title: "Pemodelan 3D", text: "Model interior dan objek 3D di Blender." },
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
    year: "Okt 2025",
    title: "UI/UX Designer - Restaurant Prototype Project",
    text: "Mengumpulkan kebutuhan, merancang wireframe dan prototipe, lalu merevisi tata letak berdasarkan masukan klien.",
  },
  {
    year: "Juni 2025",
    title: "UI/UX Designer dan Front-End Developer - Wisma Damai Rental House",
    text: "Merancang UI/UX dari kebutuhan pemilik dan pengunjung, membangun front-end dengan HTML, CSS, dan JavaScript, lalu menghubungkannya ke domain wismadamai.com.",
  },
  {
    year: "2023 - 2027",
    title: "S1 Sistem Informasi - BINUS University",
    text: "Mendalami UI/UX dan pemrograman, dari riset pengguna sampai pengembangan front-end dan back-end.",
  },
  {
    year: "Okt 2021 - Mar 2022",
    title: "Digital Content Creator - Fadira Surya Indonesia",
    text: "Membuat dan mengelola konten pemasaran digital dengan Adobe Creative Suite untuk kampanye di media sosial.",
  },
  {
    year: "2020 - 2023",
    title: "SMK Jurusan Animasi - SMK 67 Jakarta",
    text: "Pendidikan menengah kejuruan di jurusan Animasi.",
  },
];

export const faq = [
  {
    q: "Bahasa pemrograman apa yang Anda pakai?",
    a: "Java, JavaScript, HTML, CSS, dan SQL, dengan JavaFX untuk aplikasi desktop dan Mendix untuk low-code.",
  },
  {
    q: "Alat desain apa yang Anda gunakan?",
    a: "Figma untuk UI/UX, Photoshop untuk konten digital, Premiere Pro dan After Effects untuk video dan motion, Blender untuk 3D, serta Clip Studio Paint untuk sketsa.",
  },
  {
    q: "Apa latar belakang pendidikan Anda?",
    a: "Saya mahasiswa Sistem Informasi di BINUS University (2023 - 2027) dan lulusan SMK 67 Jakarta jurusan Animasi (2020 - 2023).",
  },
  {
    q: "Sertifikasi apa yang Anda miliki?",
    a: certifications.map((c) => `${c.name} (${c.issuer}, ${c.year})`).join("; ") + ".",
  },
];
