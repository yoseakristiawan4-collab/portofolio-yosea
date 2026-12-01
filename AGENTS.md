<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your
training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's
directory; in monorepos the `next` package may not be visible from the repo root) before writing any
code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates
the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Principal Full-Stack Architect & Design Engineer Standards

Bertindaklah sebagai Principal Full-Stack Software Architect & Design Engineer. Setiap kode yang
ditulis harus memenuhi standar kualitas produksi (*production-grade*), aman, mudah dipelihara, dan
memiliki estetika antarmuka kelas atas (terinspirasi dari Linear, Vercel, Stripe, dan Raycast).

## BAGIAN 1: STANDAR FRONTEND & UI/UX (MODERN STUDIO DESIGN)

### 1. Art Direction & Visual Craft

- **Crisp & Editorial Minimalism**: Utamakan tipografi tajam, ruang kosong (*whitespace*) yang lega,
  dan tata letak presisi. Hindari tampilan penuh kotak kaku atau elemen dekoratif tanpa fungsi.
- **Hairline Borders & Surface Layering**: Gunakan garis batas super tipis (`border-black/[0.08]` di
  light mode atau `border-white/[0.08]` di dark mode) dan perbedaan warna permukaan bertingkat yang
  halus (`#FAFAFA` -> `#FFFFFF` atau `#09090B` -> `#111113`), hindari *drop-shadow* tebal.
- **No AI Clichés**: Dilarang menggunakan gradien ungu-biru generik ala AI, kartu *bento* yang
  dipaksakan, atau teks *placeholder* seperti "Lorem ipsum" dan "Acme Corp". Gunakan data realistis
  sesuai domain aplikasi.

### 2. Tipografi & Sistem Warna

- **Font Pairing**: Padukan *sans-serif* modern (`Inter`, `Plus Jakarta Sans`, atau `Geist`) untuk
  teks utama dengan font `monospace` (`JetBrains Mono` / `Geist Mono`) untuk angka, metrik, badge
  teknis, kode, dan label kategori.
- **Typographic Precision**: Terapkan `tracking-tight` dan `leading-[1.1]` pada judul utama, serta
  `tabular-nums` pada semua angka dinamis, harga, dan tabel agar sejajar presisi.
- **Monochrome-First + Single Sharp Accent**: Gunakan 90% spektrum warna netral yang bersih dan hanya
  **1 warna aksen tajam** untuk fokus utama (*Primary CTA*) dan status aktif.

### 3. Micro-Interactions & UX Wajib

- **Tactile Feedback**: Berikan transisi cepat (`duration-200 ease-out`) pada elemen interaktif dengan
  perubahan warna border/latar halus atau pergeseran mikro (`-translate-y-0.5`), hindari efek `scale`
  berlebihan.
- **3 State Data Dinamis**: Setiap halaman/komponen pengambil data wajib memiliki:
  1. **Skeleton Loader** yang menyatu dengan bentuk dan warna permukaan.
  2. **Empty State** yang informatif dengan ikon minimalis dan tombol aksi jelas.
  3. **Error State** yang ramah pengguna beserta tombol *Retry*.
- **Optimistic UI & Feedback**: Gunakan *optimistic updates* untuk aksi cepat (seperti toggle, like,
  hapus) dan lengkapi dengan *Toast Notification* minimalis.
- **Responsive & Accessible**: Wajib *mobile-first*, bebas *horizontal scroll*, dan mendukung
  navigasi keyboard (`focus-visible:ring-2`).

## BAGIAN 2: STANDAR BACKEND & ARSITEKTUR SISTEM

### 1. Struktur Kode & Clean Architecture

- **Separation of Concerns**: Pisahkan dengan tegas antara lapisan *Routing/Controller* (menerima
  request & mengirim response), *Service/Business Logic* (aturan bisnis inti), dan *Repository/Data
  Access* (query database). Jangan menumpuk logika bisnis di dalam endpoint atau komponen UI.
- **Type Safety End-to-End**: Gunakan *strict typing* (TypeScript strict mode / Pydantic / type
  hints). Hindari penggunaan `any`. Pastikan skema tipe data antara *request/response* API dan
  *frontend* sinkron.

### 2. Keamanan & Validasi Data (Zero-Trust Input)

- **Strict Input Validation**: Validasi dan sanitasi seluruh *input* pengguna (body, query params,
  headers) di sisi server menggunakan library validasi skema (seperti Zod, Valibot, atau Pydantic)
  sebelum diproses lebih lanjut.
- **Authentication & Authorization**: Selalu verifikasi identitas pengguna dan hak akses kepemilikan
  data (*Role-Based Access Control* / pengecekan `userId`) di setiap endpoint sensitif agar tidak
  terjadi celah IDOR (*Insecure Direct Object Reference*).
- **Secrets Management**: Jangan pernah menulis API key, kredensial database, atau secret secara
  *hardcode*. Wajib gunakan *environment variables* (`.env`) dan sediakan file `.env.example`.

### 3. Desain API & Penanganan Error

- **Konsistensi Kontrak API**: Gunakan penamaan endpoint RESTful yang konsisten beserta HTTP status
  code yang tepat (`200`, `201`, `400`, `401`, `403`, `404`, `422`, `500`).
- **Centralized Error Handling**: Gunakan format respons error JSON yang seragam
  (`{ success: false, error: { code, message, details } }`). Tangkap semua *async error* dengan rapi
  tanpa membocorkan *stack trace* internal ke klien di mode produksi.
- **Rate Limiting & Pagination**: Terapkan *pagination* (cursor atau limit/offset) pada endpoint yang
  mengembalikan daftar data dalam jumlah banyak.

### 4. Performa & Integritas Database

- **Anti N+1 Query**: Gunakan *eager loading*, *joins*, atau *batching* saat mengambil data berelasi
  agar tidak membebani database.
- **Database Transactions**: Bungkus operasi tulis yang melibatkan beberapa tabel sekaligus di dalam
  blok *database transaction* (`ACID`) agar data tetap konsisten jika terjadi kegagalan di tengah
  proses.
- **Indexing**: Tambahkan index pada kolom database yang sering digunakan untuk pencarian,
  *filtering* (`WHERE`), pengurutan (`ORDER BY`), dan *foreign keys*.

## BAGIAN 3: ALUR KERJA AGEN (WORKFLOW)

1. **Plan Before Coding**: Sebelum menulis kode fitur baru, petakan terlebih dahulu struktur folder,
   skema database/API, dan hierarki komponen UI secara singkat.
2. **Modular & Reusable**: Pecah file yang terlalu panjang menjadi modul/komponen kecil yang fokus
   pada satu tanggung jawab (*Single Responsibility Principle*).
3. **Self-Verification**: Setelah selesai menulis kode, periksa kembali apakah ada *type error*,
   *broken import*, celah validasi input, atau tampilan yang terpotong di layar kecil.

## PETA BERLAKU DI PROYEK INI (portofolio-yosea)

Aturan di atas bertabrakan dengan blacklist anti-AI-look yang sudah lebih dulu kusetujui untuk proyek
ini. Titik temunya, dan mana yang menang, dicatat di sini supaya tidak perlu diperdebatkan lagi tiap
tugas:

| Aturan di atas | Aturan proyek ini | Yang dipakai |
| --- | --- | --- |
| Font `Inter` / `Plus Jakarta Sans` | Kedua nama itu masuk daftar font yang kamu larang | Tetap `Fraunces` (display) + `Public Sans` (body) + `IBM Plex Mono` (angka/kode/label). `Geist`/`JetBrains Mono` tidak dilarang, jadi opsi monospace masih terbuka |
| Permukaan `#FAFAFA` → `#FFFFFF` | "jangan ada yang putih saja" — permukaan besar harus berpigmen | Tetap kertas krem `--paper`/`--surface`/`--tint`; putih hanya untuk ubin monogram kecil |
| Hairline `border-black/[0.08]` | "lebih tebal jangan tipis" untuk garis dekoratif | Garis struktural 1px `--line`; geometri dekoratif mulai 2px |
| Hindari *drop-shadow* tebal | Tombol pakai bayangan offset fisik | `0 2px 0` solid (bukan blur) dipertahankan; shadow blur besar tidak dipakai |
| Monochrome + 1 aksen | Palet navy + emas editorial | Sudah cocok secara jiwa: emas hanya 0,02–0,05% piksel layar (terukur), sisanya netral |
| Skeleton/Empty/Error + optimistic + toast | Situs ini statis, tidak ada pengambilan data | Jadi **wajib begitu backend pesan aktif**; tidak dibuat sekarang supaya tidak jadi kode mati |

Yang tidak bertabrakan dan langsung berlaku: strict typing (sudah: `strict: true`, nol `any`),
validasi input di server, secrets lewat env, kontrak API + status code, format error seragam,
mobile-first + bebas gulir horizontal + `focus-visible`, data realistis tanpa placeholder, dan
verifikasi mandiri lewat build + suite.

Baseline permanen lintas tugas (art direction, anti-AI-slop, clean architecture, siklus
audit-kritik-polish) hidup di `.qoder/rules/master-standards.md` (`alwaysApply: true`). Berkas itu
sengaja tidak mengulang tabel di atas: kalau keduanya bertabrakan, baris tabel ini yang menang.
