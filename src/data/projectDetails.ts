export type ProjectDetail = {
  /** Hero image shown first in the popup (path under /public). Without it a placeholder is shown. */
  image?: string;
  imageAlt?: string;
  /** CSS object-position of the hero image, e.g. "center top" (default) or "center". */
  imagePosition?: string;
  /** Line under the title, e.g. the project type. */
  subtitle?: string;
  /** Role chips shown under the subtitle. */
  roles?: string[];
  /** Text blocks. `text` can be one paragraph or several. */
  sections: { title: string; text: string | string[] }[];
  galleryTitle?: string;
  gallery?: { src: string; alt: string }[];
  stack?: { group: string; items: string[] }[];
  steps?: { title: string; text: string }[];
};

/** DUMMY content, used for every project that has no entry in `projectDetails`. */
export const dummyDetail: ProjectDetail = {
  sections: [
    {
      title: "Latar belakang",
      text: "Teks dummy. Jelaskan konteks proyek: siapa penggunanya, masalah apa yang ingin diselesaikan, dan batasan yang ada.",
    },
    {
      title: "Proses",
      text: "Teks dummy. Ceritakan langkah pengerjaan, mulai dari riset dan wireframe sampai desain akhir dan implementasi.",
    },
    {
      title: "Hasil",
      text: "Teks dummy. Rangkum hasil akhir proyek dan apa yang dipelajari selama mengerjakannya.",
    },
  ],
};

/** Per-project details. The key must match the project name in `featured` (case and symbols are ignored). */
export const projectDetails: Record<string, ProjectDetail> = {
  "Indotrading AI": {
    image: "/images/projects/IndotradingAI/idtai0.png",
    imageAlt: "Tampilan platform Indotrading AI",
    imagePosition: "center top",
    subtitle: "AI Customer Engagement & CRM Platform",
    roles: ["UI/UX Design", "Full-Stack Development", "AI Integration"],
    sections: [
      {
        title: "Masalah",
        text: [
          "Pengelolaan interaksi pelanggan, tindak lanjut leads, dan penjadwalan appointment membutuhkan proses yang terintegrasi agar tim dapat menangani leads secara lebih efisien. Proses yang terpisah antara komunikasi, pengelolaan data pelanggan, dan follow-up berpotensi membuat informasi sulit dipantau serta memperlambat respons terhadap calon pelanggan.",
          "Selain itu, kebutuhan akan sistem AI yang dapat membantu menangani percakapan, memahami konteks bisnis, dan mendukung proses tindak lanjut menjadi tantangan dalam membangun platform customer engagement yang terintegrasi.",
        ],
      },
      {
        title: "Solusi",
        text: [
          "Mengembangkan Indotrading AI, sebuah platform customer engagement berbasis AI yang mengintegrasikan chatbot, pengelolaan leads, percakapan pelanggan, appointment, dan pipeline dalam satu dashboard.",
          "Platform ini dirancang untuk membantu tim mengelola interaksi pelanggan, mengotomatisasi proses follow-up, mengintegrasikan AI agent dengan knowledge base bisnis, serta memantau aktivitas leads melalui sistem CRM terintegrasi.",
        ],
      },
    ],
    galleryTitle: "Tampilan platform",
    gallery: [
      { src: "/images/projects/IndotradingAI/idtai2.png", alt: "Tampilan platform Indotrading AI (2)" },
      { src: "/images/projects/IndotradingAI/idtai3.png", alt: "Tampilan platform Indotrading AI (3)" },
      { src: "/images/projects/IndotradingAI/idtai4.png", alt: "Tampilan platform Indotrading AI (4)" },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js", "React", "TypeScript"] },
      { group: "Backend", items: ["Next.js API Routes"] },
      { group: "Database", items: ["Microsoft SQL Server"] },
      { group: "AI Model", items: ["Ollama", "Qwen 2.5 7B"] },
      { group: "Automation & Integration", items: ["n8n", "WhatsApp Business API", "Calendly API"] },
      { group: "Development Tools", items: ["Git", "GitHub", "Visual Studio Code"] },
    ],
    steps: [
      {
        title: "Research & Planning",
        text: "Mengidentifikasi kebutuhan sistem, alur pengelolaan leads, interaksi pelanggan, serta kebutuhan integrasi AI dan CRM untuk menentukan struktur fitur dan alur kerja platform.",
      },
      {
        title: "UI/UX Design",
        text: "Merancang struktur dashboard, navigasi, tampilan CRM, percakapan, AI agent, appointment, pipeline, dan konfigurasi sistem dengan mempertimbangkan usability serta efisiensi operasional.",
      },
      {
        title: "Front-End Development",
        text: "Mengimplementasikan desain ke dalam antarmuka web menggunakan Next.js, React, dan TypeScript, termasuk dashboard, pengelolaan data, komponen interaktif, serta berbagai halaman konfigurasi.",
      },
      {
        title: "Backend & Database Integration",
        text: "Mengembangkan API, mengintegrasikan aplikasi dengan Microsoft SQL Server, serta mengelola data leads, percakapan, appointment, konfigurasi agent, dan informasi terkait sistem.",
      },
      {
        title: "AI Integration & Automation",
        text: "Mengintegrasikan model AI lokal melalui Ollama, mengembangkan alur AI agent dengan knowledge base, serta menghubungkan sistem dengan layanan eksternal dan workflow automation untuk mendukung proses customer engagement.",
      },
      {
        title: "Testing & Iteration",
        text: "Melakukan pengujian fitur, debugging, evaluasi alur sistem, serta perbaikan UI dan integrasi berdasarkan hasil implementasi untuk meningkatkan stabilitas dan konsistensi platform.",
      },
    ],
  },
};
