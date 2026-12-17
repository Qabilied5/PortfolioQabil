/* ------------------------------------------------------------------ */
/* Publikasi ilmiah. Tambah entri baru di paling atas (urut terbaru).  */
/* ------------------------------------------------------------------ */
export interface PublicationAuthor {
  name: string;
  /** true untuk nama Anda: ditebalkan di daftar penulis. */
  me?: boolean;
}

export interface Publication {
  title: string;
  authors: PublicationAuthor[];
  /** Nama jurnal / konferensi. */
  venue: string;
  /** Mis. "Vol. 18 No. 1". */
  issue: string;
  year: number;
  keywords: string[];
  /** Ringkasan singkat dalam Bahasa Indonesia (bukan salinan abstrak asli). */
  summary: string;
  /** Angka kunci dari hasil penelitian (opsional, maksimal 3). */
  highlights?: { value: string; label: string }[];
  license?: string;
  /** Halaman artikel di situs jurnal. */
  pageUrl: string;
  /** Berkas PDF yang bisa langsung dibaca. */
  pdfUrl: string;
  /** Flipbook 3D interaktif. Kosongkan untuk menyembunyikan buku. */
  flipbook?: {
    /** Lokasi PDF di folder /public, mis. "/pdf/My_Publication_PDF.pdf". */
    src: string;
    /** Lebar / tinggi satu halaman. Letter = 612 / 792. */
    ratio: number;
  };
}

export const publications: Publication[] = [
  {
    title: "Design and Implementation of RPA for Financial Audit and Notification Automation",
    authors: [
      { name: "Jovita Junilla" },
      { name: "Jessica Selistio" },
      { name: "Qabil Putra Sandi", me: true },
      { name: "Ali Gunawan" },
    ],
    venue: "Internetworking Indonesia Journal",
    issue: "Vol. 18 No. 1",
    year: 2026,
    keywords: ["Intelligent Automation", "Autonomous Agent", "Business Process Management", "Workflow Management Software"],
    summary:
      "Alur RPA \u201Caudit ke aksi\u201D yang tidak mengubah sistem sekolah yang sudah ada: mencocokkan data tunggakan dari beberapa sistem, menyinkronkan kontak orang tua dari Google Sheets, lalu mengirim pengingat pembayaran lewat WhatsApp secara berjenjang. Diuji pada 898 catatan pembayaran siswa di sebuah sekolah.",
    highlights: [
      { value: "4,9\u00D7", label: "Lebih cepat dari proses manual (1.897 \u2192 387 menit)" },
      { value: "46\u00D7", label: "Biaya operasional rutin lebih rendah" },
      { value: "100%", label: "Akurasi validasi pada uji penerimaan pengguna" },
    ],
    license: "CC BY-NC-ND 4.0",
    pageUrl: "https://internetworkingindonesia.org/index.php/iij/article/view/174",
    pdfUrl: "https://internetworkingindonesia.org/index.php/iij/article/view/174/118",
    flipbook: { src: "/pdf/My_Publication_PDF.pdf", ratio: 612 / 792 },
  },
];
