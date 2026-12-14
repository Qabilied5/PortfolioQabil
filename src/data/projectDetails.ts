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
  /** Clickable links shown in the popup header (opens in a new tab), e.g. live demo or repo. */
  links?: { label: string; url: string }[];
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
    image: "/images/projects/IndotradingAI/COVER.png",
    imageAlt: "Tampilan platform Indotrading AI",
    imagePosition: "center top",
    subtitle: "AI Customer Engagement & CRM Platform",
    links: [{ label: "Github Repo", url: "https://github.com/Qabilied5/IDTAI-Clone-2" }],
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
      { src: "/images/projects/IndotradingAI/idtai0.png", alt: "Tampilan platform Indotrading AI (1)" },
      { src: "/images/projects/IndotradingAI/idtai1.png", alt: "Tampilan platform Indotrading AI (2)" },
      { src: "/images/projects/IndotradingAI/idtai2.png", alt: "Tampilan platform Indotrading AI (3)" },
      { src: "/images/projects/IndotradingAI/idtai3.png", alt: "Tampilan platform Indotrading AI (4)" },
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

  "Workflow Automation System": {
    image: "/images/projects/WorkflowAutomation/COVER.png",
    imageAlt: "Cover Workflow Automation System",
    imagePosition: "center top",
    subtitle: "Browser Automation & Workflow Management",
    roles: [
      "Python Development",
      "Browser Automation",
      "Workflow Automation",
    ],
    sections: [
      {
        title: "Masalah",
        text: [
          "Proses operasional berbasis web sering kali melibatkan pekerjaan repetitif, seperti mengelola banyak data, melakukan interaksi melalui browser, memproses permintaan secara berulang, serta memantau hasil setiap pekerjaan secara manual. Proses tersebut membutuhkan waktu dan berisiko menimbulkan kesalahan ketika dilakukan dalam skala besar.",
          "Diperlukan sistem automasi yang mampu mengintegrasikan pemrosesan data, interaksi browser, validasi, dan pencatatan hasil dalam satu workflow yang terstruktur.",
        ],
      },
      {
        title: "Solusi",
        text: [
          "Mengembangkan sistem workflow automation berbasis Python yang mengintegrasikan browser automation dan pemrosesan data Excel untuk menjalankan berbagai tugas operasional berbasis web secara otomatis.",
          "Sistem dirancang menggunakan pendekatan modular, sehingga proses pengolahan data, interaksi browser, validasi tindakan, serta pengelolaan status pekerjaan dapat dipisahkan dan dikembangkan secara terstruktur.",
          "Implementasi mencakup automated batch processing, pengecekan kondisi sebelum eksekusi, pencegahan tindakan duplikat, error handling, retry mechanism, serta verifikasi hasil untuk memastikan setiap proses berjalan sesuai kondisi yang ditentukan.",
        ],
      },
      {
        title: "Fitur Utama",
        text: [
          "Browser Automation: Mengotomatisasi interaksi dengan elemen web melalui Playwright dan Chromium.",
          "Excel-Based Data Processing: Membaca, memvalidasi, dan memperbarui data pekerjaan menggunakan Excel sebagai sumber input dan pencatatan hasil.",
          "Batch Execution: Menjalankan pekerjaan terhadap banyak data secara berurutan dengan pengaturan batas eksekusi.",
          "Automated Validation: Memastikan input dan kondisi tindakan sesuai sebelum proses dijalankan.",
          "Duplicate Prevention: Memeriksa kondisi data untuk menghindari tindakan yang sudah pernah berhasil dilakukan.",
          "Error Handling & Recovery: Mengelola kegagalan proses, menyediakan mekanisme retry, dan melakukan pengecekan ulang terhadap pekerjaan yang gagal.",
          "Progress Persistence: Menyimpan status setiap pekerjaan secara langsung agar progress tetap tersedia ketika proses dihentikan.",
          "Dry-Run Mode: Menguji alur automasi tanpa melakukan perubahan permanen pada sistem target.",
          "Execution Diagnostics: Mengambil screenshot pada kondisi tertentu untuk membantu proses debugging dan troubleshooting.",
        ],
      },
    ],
    stack: [
      {
        group: "Programming Language",
        items: ["Python"],
      },
      {
        group: "Browser Automation",
        items: ["Playwright", "Chromium", "Chrome DevTools Protocol"],
      },
      {
        group: "Data Processing",
        items: ["OpenPyXL", "Microsoft Excel"],
      },
      {
        group: "Development Tools",
        items: ["Visual Studio Code", "Google Chrome"],
      },
    ],
    steps: [
      {
        title: "Workflow Analysis",
        text: "Mengidentifikasi proses operasional yang repetitif, memahami struktur data, menentukan kondisi eksekusi, serta menyusun alur automasi berdasarkan kebutuhan pekerjaan.",
      },
      {
        title: "System Architecture",
        text: "Membangun struktur aplikasi Python secara modular dengan memisahkan konfigurasi, browser utilities, pemrosesan Excel, validasi, dan logika eksekusi utama.",
      },
      {
        title: "Browser Automation Development",
        text: "Mengimplementasikan interaksi browser menggunakan Playwright dengan memanfaatkan sesi Chrome yang sudah terautentikasi melalui Chrome DevTools Protocol.",
      },
      {
        title: "Data Processing & Integration",
        text: "Mengintegrasikan OpenPyXL untuk membaca data secara batch, memvalidasi input, memperbarui status pekerjaan, dan menyimpan hasil eksekusi ke dalam Excel.",
      },
      {
        title: "Validation & Error Handling",
        text: "Mengembangkan mekanisme validasi sebelum tindakan dijalankan, pencegahan duplikasi, penanganan error, retry, serta verifikasi ulang hasil proses.",
      },
      {
        title: "Testing & Reliability",
        text: "Melakukan pengujian workflow, dry-run execution, pengujian integrasi Excel, serta pemeriksaan hasil untuk meningkatkan keandalan dan konsistensi sistem.",
      },
    ],
  },


  "Qrents - Financial Management": {
    image: "/images/projects/Qrents/COVER.png",
    imageAlt: "Tampilan dashboard Qrents",
    imagePosition: "center top",
    subtitle: "Property & Rental Management System",
    links: [{ label: "Kunjungi Qrents", url: "https://qrents.vercel.app/" }],
    roles: [
      "UI/UX Design",
      "Full-Stack Development",
      "Database Integration",
    ],
    sections: [
      {
        title: "Masalah",
        text: [
          "Pengelolaan properti sewaan melibatkan berbagai aktivitas, mulai dari pencatatan informasi properti, pengelolaan penyewa, pemantauan pembayaran, hingga pencatatan pendapatan dan pengeluaran. Ketika proses tersebut dikelola secara terpisah, pemilik properti akan kesulitan memantau kondisi operasional dan keuangan secara menyeluruh.",
          "Diperlukan sebuah sistem terintegrasi yang mampu menyederhanakan administrasi properti, mengelola transaksi keuangan, serta menyediakan informasi yang akurat untuk membantu pemilik mengambil keputusan.",
        ],
      },
      {
        title: "Solusi",
        text: [
          "Mengembangkan Qrents, sebuah aplikasi manajemen properti berbasis web yang mengintegrasikan pengelolaan properti, penyewa, transaksi keuangan, cicilan, dan laporan dalam satu platform.",
          "Platform menyediakan dashboard analitik untuk memantau pendapatan, pengeluaran, keuntungan bersih, status okupansi, dan arus kas. Dilengkapi dengan autentikasi pengguna, integrasi Google OAuth, serta fitur Progressive Web App (PWA) untuk memberikan pengalaman penggunaan yang lebih fleksibel.",
        ],
      },
      {
        title: "Fitur Utama",
        text: [
          "Dashboard & Analytics: Menampilkan ringkasan keuangan, statistik okupansi properti, transaksi, serta grafik pendapatan dan pengeluaran selama enam bulan terakhir.",
          "Property Management: Mengelola informasi properti, kategori, alamat, harga sewa, dan status ketersediaan.",
          "Tenant Management: Mengelola data penyewa, informasi kontak, perjanjian sewa, deposit, dan periode penyewaan.",
          "Income & Expense Tracking: Mencatat dan mengategorikan pendapatan sewa serta pengeluaran operasional properti.",
          "Cash Flow Management: Memantau pemasukan dan pengeluaran non-sewa secara terpisah.",
          "Installment Management: Mengelola jadwal cicilan, riwayat pembayaran, sisa tagihan, dan pembayaran sekaligus.",
          "Financial Reports: Menyajikan laporan keuangan berdasarkan properti dan periode, termasuk ekspor data ke format CSV.",
          "Authentication: Mendukung registrasi, login, JWT-based authentication, dan Google OAuth 2.0.",
          "Reminders & Calendar: Memantau tenggat pembayaran sewa, jadwal cicilan, dan masa berakhir kontrak.",
          "Progressive Web App: Mendukung pengalaman aplikasi web yang dapat diinstal pada perangkat.",
        ],
      },
    ],
    galleryTitle: "Tampilan platform",
    gallery: [
      { src: "/images/projects/Qrents/1.png", alt: "Dashboard Qrents" },
      { src: "/images/projects/Qrents/2.png", alt: "Manajemen properti Qrents" },
      { src: "/images/projects/Qrents/3.png", alt: "Manajemen penyewa Qrents" },
      { src: "/images/projects/Qrents/4.png", alt: "Pengelolaan pendapatan Qrents" },
      { src: "/images/projects/Qrents/5.png", alt: "Pengelolaan pengeluaran Qrents" },
      { src: "/images/projects/Qrents/6.png", alt: "Manajemen kas Qrents" },
      { src: "/images/projects/Qrents/7.png", alt: "Manajemen cicilan Qrents" },
      { src: "/images/projects/Qrents/8.png", alt: "Laporan keuangan Qrents" },
      { src: "/images/projects/Qrents/9.png", alt: "Pengaturan aplikasi Qrents" },
    ],
    stack: [
      {
        group: "Frontend",
        items: ["HTML5", "CSS3", "JavaScript"],
      },
      {
        group: "Backend",
        items: ["Node.js", "Express.js", "REST API"],
      },
      {
        group: "Database",
        items: ["MongoDB", "Mongoose"],
      },
      {
        group: "Authentication & Security",
        items: [
          "JWT",
          "Passport.js",
          "Google OAuth 2.0",
          "bcryptjs",
          "CORS",
        ],
      },
      {
        group: "Data Visualization",
        items: ["Chart.js"],
      },
      {
        group: "Web Application",
        items: ["Progressive Web App (PWA)"],
      },
      {
        group: "Deployment",
        items: ["Vercel", "Render"],
      },
      {
        group: "Development Tools",
        items: ["Visual Studio Code", "Git", "GitHub"],
      },
    ],
    steps: [
      {
        title: "Research & Planning",
        text: "Mengidentifikasi kebutuhan pengelolaan properti, penyewa, transaksi keuangan, dan administrasi sewa. Menentukan struktur fitur, kebutuhan data, serta alur operasional aplikasi.",
      },
      {
        title: "UI/UX Design",
        text: "Merancang dashboard, navigasi, halaman manajemen properti, penyewa, transaksi, dan laporan keuangan dengan mempertimbangkan usability, konsistensi visual, serta efisiensi pengelolaan data.",
      },
      {
        title: "Front-End Development",
        text: "Mengimplementasikan antarmuka responsif menggunakan HTML5, CSS3, dan JavaScript, termasuk dashboard interaktif, formulir pengelolaan data, visualisasi keuangan, dan navigasi aplikasi.",
      },
      {
        title: "Backend & Database Development",
        text: "Mengembangkan REST API menggunakan Node.js dan Express.js, mengintegrasikan MongoDB melalui Mongoose, serta mengimplementasikan operasi CRUD untuk pengelolaan properti, penyewa, dan transaksi.",
      },
      {
        title: "Authentication & Security",
        text: "Mengimplementasikan autentikasi berbasis JWT, integrasi Google OAuth 2.0 menggunakan Passport.js, serta mekanisme password hashing dan konfigurasi keamanan aplikasi.",
      },
      {
        title: "Financial Analytics & Integration",
        text: "Mengembangkan logika perhitungan pendapatan, pengeluaran, keuntungan bersih, dan arus kas. Mengintegrasikan Chart.js untuk visualisasi data serta fitur laporan dan ekspor CSV.",
      },
      {
        title: "Testing & Deployment",
        text: "Melakukan pengujian API, validasi data, autentikasi, dan fungsionalitas aplikasi. Mengimplementasikan Progressive Web App serta melakukan deployment frontend dan backend menggunakan Vercel dan Render.",
      },
    ],
  },

};