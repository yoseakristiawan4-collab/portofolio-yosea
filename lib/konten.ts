export const identitas = {
  nama: "Yosea Kristiawan",
  inisial: "YK",
  peran: "Web Developer",
  kelas: "XI-C PPLG",
  tahun: "2026",
  sekolah: "SMK Telekomunikasi Tunas Harapan",
  email: "yoseakristiawan@gmail.com",
  github: "https://github.com/yoseakristiawan4-collab",
  situs: "https://portofolio-yosea.vercel.app",
  ringkas:
    "Saya membangun aplikasi web penuh: basis data di sisi server, lalu antarmuka yang saya uji sendiri lewat peramban. Satu di antaranya sudah berjalan di produksi.",
};

export type Taraf = "Dipakai tiap hari" | "Sering" | "Pernah";

export type Karya = {
  kode: string;
  nama: string;
  status: "Produksi" | "Selesai" | "Berjalan";
  tahun: string;
  ringkas: string;
  peran: string;
  tumpukan: string[];
  bukti: { label: string; nilai: string; kode?: boolean }[];
  tautan?: { teks: string; href: string }[];
  /* tangkapan layar asli, dipotret lewat peramban pada ukuran 1440x900 */
  gambar?: { src: string; alt: string };
  /* alamat yang benar-benar dibuka orang, dipakai di bar bingkai peramban */
  alamat?: string;
};

export const karya: Karya[] = [
  {
    kode: "01",
    nama: "BK Telsa",
    status: "Produksi",
    tahun: "2026",
    ringkas:
      "Sistem bimbingan konseling untuk SMK, saya bangun ulang dari Google Apps Script menjadi Next.js dan PostgreSQL. Enam peran berbagi satu basis data yang mencatat setiap perubahan, dan laporan konselingnya tercetak di kertas F4.",
    peran: "Perancang dan pembangun penuh",
    tumpukan: ["Next.js 16", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "Supabase"],
    bukti: [
      { label: "Rute nyata", nilai: "37 dari 42 layar" },
      { label: "Uji otomatis", nilai: "1.858 lulus · 0 gagal" },
      { label: "Migrasi basis data", nilai: "12 terkunci" },
      { label: "Baris per kueri", nilai: "220 → 25" },
    ],
    tautan: [{ teks: "Lihat aplikasi", href: "https://bk-telsa.vercel.app" }],
    alamat: "bk-telsa.vercel.app",
    gambar: {
      src: "/karya/bk-telsa.png",
      alt: "Layar masuk BK Telsa di produksi, dengan alamat sekolah dan NPSN di sisi kiri",
    },
  },
  {
    kode: "02",
    nama: "SIA Manajemen Siswa",
    status: "Selesai",
    tahun: "2026",
    ringkas:
      "Aplikasi manajemen siswa dari kursus sembilan modul. Alur registrasi, login, dasbor grafik, dan CRUD kelas saya kerjakan sendiri, dan tiap modul saya buktikan lewat tangkapan layar dari URL live.",
    peran: "Peserta kursus, pengerjaan mandiri",
    tumpukan: ["React", "Vite", "TypeScript", "Tailwind", "shadcn/ui", "Supabase"],
    bukti: [
      { label: "Modul selesai", nilai: "9 dari 9" },
      { label: "Baris grafik terbukti", nilai: "137" },
      { label: "Deploy", nilai: "Vercel" },
    ],
  },
  {
    kode: "03",
    nama: "AskTunas",
    status: "Berjalan",
    tahun: "2025",
    ringkas:
      "Situs tanya jawab sekolah yang saya tiru menjadi dua aplikasi: frontend di Vite dan panel admin di Next.js. Keduanya saya sambungkan lewat variabel lingkungan.",
    peran: "Pembangun dua sisi (frontend dan admin)",
    tumpukan: ["Next.js", "Vite", "React", "REST"],
    bukti: [
      { label: "Aplikasi", nilai: "2 dalam satu repositori" },
      { label: "Sambungan", nilai: "VITE_ADMIN_URL", kode: true },
    ],
    gambar: {
      src: "/karya/asktunas.jpg",
      alt: "Beranda AskTunas: judul besar, lingkaran program keahlian, dan baris angka siswa aktif",
    },
  },
];

export const keahlian: { gugus: string; isi: { nama: string; taraf: Taraf }[] }[] = [
  {
    gugus: "Antarmuka",
    isi: [
      { nama: "React dan Next.js App Router", taraf: "Dipakai tiap hari" },
      { nama: "TypeScript", taraf: "Dipakai tiap hari" },
      { nama: "Tailwind CSS dan token desain", taraf: "Dipakai tiap hari" },
      { nama: "Animasi halus dengan reduced motion", taraf: "Sering" },
    ],
  },
  {
    gugus: "Sisi server dan data",
    isi: [
      { nama: "Node.js, server action, REST", taraf: "Dipakai tiap hari" },
      { nama: "Prisma dan migrasi PostgreSQL", taraf: "Dipakai tiap hari" },
      { nama: "PHP dan MySQL", taraf: "Sering" },
      { nama: "Aturan peran dan saringan baca", taraf: "Sering" },
    ],
  },
  {
    gugus: "Alat dan pembuktian",
    isi: [
      { nama: "Git dan GitHub", taraf: "Dipakai tiap hari" },
      { nama: "Deploy ke Vercel", taraf: "Dipakai tiap hari" },
      { nama: "Uji ujung ke ujung lewat Chrome DevTools Protocol", taraf: "Sering" },
      { nama: "Google Apps Script", taraf: "Pernah" },
    ],
  },
];

export const langkah = [
  {
    waktu: "2026",
    judul: "BK Telsa naik ke produksi",
    tubuh:
      "Saya menyelesaikan aplikasi bimbingan konseling sampai gelombang ketiga, lalu memasangnya di Vercel dengan basis data Supabase yang hidup.",
  },
  {
    waktu: "2026",
    judul: "Kursus fullstack sembilan modul",
    tubuh:
      "Dari nol sampai dasbor dan CRUD kelas. Setiap modul saya buktikan dengan tangkapan layar dari URL live saat aplikasi sudah terpasang di Vercel.",
  },
  {
    waktu: "2026",
    judul: "Kelas XI jurusan PPLG",
    tubuh:
      "Belajar pemrograman web dan basis data di SMK Telekomunikasi Tunas Harapan, mengerjakan proyek yang dipakai sekolah sendiri.",
  },
  {
    waktu: "2025",
    judul: "AskTunas dan dua aplikasi dalam satu repo",
    tubuh:
      "Pertama kali menyusun frontend dan panel admin sebagai dua aplikasi terpisah yang saling memanggil lewat variabel lingkungan.",
  },
];
