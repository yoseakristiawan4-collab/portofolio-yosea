export const identitas = {
  nama: "Yosea Kristiawan",
  inisial: "YK",
  peran: "Web Developer",
  kelas: "XI-C PPLG",
  tahun: "2026",
  sekolah: "SMK Telekomunikasi Tunas Harapan",
  email: "yoseakristiawan@gmail.com",
  github: "https://github.com/yoseakristiawan4-collab",
  ringkas:
    "Saya membangun aplikasi web penuh: basis data, aturan peran, dan antarmuka yang bisa diuji. Satu proyek sudah berjalan di produksi.",
};

export type Karya = {
  kode: string;
  nama: string;
  status: "Produksi" | "Selesai" | "Berjalan";
  tahun: string;
  ringkas: string;
  peran: string;
  tumpukan: string[];
  bukti: { label: string; nilai: string }[];
  tautan?: { teks: string; href: string }[];
};

export const karya: Karya[] = [
  {
    kode: "01",
    nama: "BK Telsa",
    status: "Produksi",
    tahun: "2026",
    ringkas:
      "Sistem Informasi Bimbingan Konseling untuk SMK. Dibangun ulang dari aplikasi Google Apps Script yang berjalan di Google Sheets menjadi aplikasi fullstack Next.js dengan PostgreSQL. Enam peran pengguna, jejak audit untuk setiap penulisan data, dan mesin PDF yang mencetak dokumen kertas F4.",
    peran: "Perancang dan pembangun penuh",
    tumpukan: ["Next.js 16", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "Supabase"],
    bukti: [
      { label: "Rute nyata", nilai: "37 dari 42 layar" },
      { label: "Uji otomatis", nilai: "1858 lulus, 0 gagal" },
      { label: "Migrasi basis data", nilai: "12 terkunci" },
      { label: "Baris per kueri", nilai: "220 turun ke 25" },
    ],
    tautan: [{ teks: "Lihat aplikasi", href: "https://bk-telsa.vercel.app" }],
  },
  {
    kode: "02",
    nama: "SIA Manajemen Siswa",
    status: "Selesai",
    tahun: "2026",
    ringkas:
      "Aplikasi manajemen siswa hasil kursus sembilan modul: registrasi dan login, tata letak klien, dasbor berisi grafik, serta CRUD kelas. Dikerjakan mengikuti materi video langkah per langkah, lalu tiap selisih dibuktikan lewat tangkapan layar dari URL yang sudah live.",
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
      "Tiru tata letak sebuah situs tanya jawab sekolah menjadi dua aplikasi yang saling terhubung: frontend di Vite dan panel admin di Next.js pada aplikasi akar. Panel admin masuk lewat URL yang diatur lewat variabel lingkungan sehingga keduanya bisa dijalankan bergantian.",
    peran: "Pembangun dua sisi (frontend dan admin)",
    tumpukan: ["Next.js", "Vite", "React", "REST"],
    bukti: [
      { label: "Aplikasi", nilai: "2 dalam satu repositori" },
      { label: "Sambungan", nilai: "VITE_ADMIN_URL" },
    ],
  },
];

export const keahlian = [
  {
    gugus: "Antarmuka",
    isi: [
      { nama: "React dan Next.js App Router", taraf: "Dipakai tiap hari" },
      { nama: "TypeScript", taraf: "Dipakai tiap hari" },
      { nama: "Tailwind CSS dan token desain", taraf: "Dipakai tiap hari" },
      { nama: "CSS 3D dan gerak yang terukur", taraf: "Sering" },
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
      "Aplikasi bimbingan konseling selesai dibangun sampai gelombang ketiga dan dipasang di Vercel dengan basis data Supabase yang hidup.",
  },
  {
    waktu: "2026",
    judul: "Kursus fullstack sembilan modul",
    tubuh:
      "Dari nol sampai dasbor dan CRUD kelas. Setiap modul dibuktikan dengan tangkapan layar dari URL live, bukan dari dugaan.",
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
