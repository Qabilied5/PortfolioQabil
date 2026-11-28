import { stack, designTools, processSteps } from "./skills";
import { projects } from "./projects";

export const headline = "Saya merancang antarmuka yang terasa natural dan enak dipakai.";

export const marquee = ["Riset", "Wireframe", "Prototipe", "Front-end", "Java", "3D", "Motion"];

export const certifications = [
  { name: "Web Developer Series 11.0 - Frontend", issuer: "dibimbing.id", year: "2025" },
  { name: "DSF37 - UI/UX Design", issuer: "dibimbing.id", year: "2025" },
  { name: "BASIC 2024 Certificate", issuer: "BINUS University", year: "2025" },
  { name: "Kelompok Penyelenggara Pemungutan Suara", issuer: "KPU Republik Indonesia", year: "2024" },
  { name: "Sertifikat Magang PT. Fadira Surya Indonesia", issuer: "PT. Fadira Surya Indonesia", year: "2021" },
];

export const stats = [
  { n: projects.length, label: "Proyek pilihan" },
  { n: designTools.length, label: "Alat desain" },
  { n: stack[0].items.length, label: "Bahasa pemrograman" },
  { n: certifications.length, label: "Sertifikat" },
];

export { processSteps };

// Add an optional `level` (0-100) to any item to show an animated meter for it.
export const skillGroups: {
  title: string;
  items: { name: string; note: string; level?: number }[];
}[] = [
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
      { name: "JavaScript", note: "Bahasa" },
      { name: "HTML dan CSS", note: "Bahasa" },
      { name: "SQL", note: "Bahasa" },
      { name: "Git dan GitHub", note: "Version control" },
      { name: "Mendix", note: "Low-code" },
    ],
  },
];

export const chips = [
  "Visual Studio Code",
  "Eclipse",
  "XAMPP",
  "JavaFX",
  "Adaptasi",
  "Kerja tim",
  "Tanggung jawab",
  "Kreatif",
];

export const services = [
  { icon: "â—§", title: "Desain UI/UX", text: "Riset, wireframe, dan prototipe interaktif di Figma." },
  { icon: "â–", title: "Pengembangan front-end", text: "Antarmuka responsif dengan HTML, CSS, dan JavaScript." },
  { icon: "â—Ž", title: "Aplikasi Java dan SQL", text: "Aplikasi dengan Java, JavaFX, dan database SQL." },
  { icon: "â—", title: "Pemodelan 3D", text: "Model interior dan objek 3D di Blender." },
  {
    icon: "â—ˆ",
    title: "Video dan konten digital",
    text: "Penyuntingan video dan konten dengan Premiere Pro, After Effects, dan Photoshop.",
  },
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