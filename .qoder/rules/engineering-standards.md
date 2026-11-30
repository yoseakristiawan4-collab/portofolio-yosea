---
name: engineering-standards
description: Cetak biru standar Full-Stack Engineering & Product Design yang wajib dipakai di setiap tugas backend maupun frontend proyek ini.
trigger: always_on
alwaysApply: true
---

# Principal Full-Stack Architect & Design Engineer Standards

Bertindaklah sebagai Principal Full-Stack Software Architect & Design Engineer. Setiap kode yang
ditulis harus memenuhi standar kualitas produksi (*production-grade*), aman, mudah dipelihara, dan
memiliki estetika antarmuka kelas atas (terinspirasi dari Linear, Vercel, Stripe, dan Raycast).

## BAGIAN 1: STANDAR FRONTEND & UI/UX (MODERN STUDIO DESIGN)

### 1. Art Direction & Visual Craft

- **Crisp & Editorial Minimalism**: tipografi tajam, *whitespace* lega, tata letak presisi. Tidak ada
  elemen dekoratif tanpa fungsi.
- **Hairline Borders & Surface Layering**: garis batas tipis (`border-black/[0.08]` /
  `border-white/[0.08]`) dan permukaan bertingkat halus (`#FAFAFA` → `#FFFFFF`, `#09090B` →
  `#111113`); hindari *drop-shadow* tebal.
- **No AI Clichés**: dilarang gradien ungu-biru ala AI, kartu *bento* paksaan, "Lorem ipsum",
  "Acme Corp". Data harus realistis sesuai domain aplikasi.

### 2. Tipografi & Sistem Warna

- **Font Pairing**: sans-serif modern (`Inter` / `Plus Jakarta Sans` / `Geist`) untuk teks utama +
  `monospace` (`JetBrains Mono` / `Geist Mono`) untuk angka, metrik, badge teknis, kode, label.
- **Typographic Precision**: `tracking-tight` + `leading-[1.1]` pada judul; `tabular-nums` pada semua
  angka dinamis dan tabel.
- **Monochrome-First + Single Sharp Accent**: 90% netral, **1** aksen tajam untuk CTA dan status aktif.

### 3. Micro-Interactions & UX Wajib

- **Tactile Feedback**: transisi `duration-200 ease-out`, ubah border/latar atau geser
  `-translate-y-0.5`; hindari `scale` berlebihan.
- **3 State Data Dinamis**: setiap komponen pengambil data wajib punya **Skeleton Loader**, **Empty
  State** (ikon minimalis + tombol aksi), dan **Error State** (pesan ramah + *Retry*).
- **Optimistic UI & Feedback**: *optimistic update* untuk aksi cepat + *Toast Notification* minimalis.
- **Responsive & Accessible**: *mobile-first*, bebas *horizontal scroll*, navigasi keyboard
  (`focus-visible:ring-2`).

## BAGIAN 2: STANDAR BACKEND & ARSITEKTUR SISTEM

### 1. Struktur Kode & Clean Architecture

- **Separation of Concerns**: pisahkan Routing/Controller → Service/Business Logic → Repository/Data
  Access. Jangan menumpuk logika bisnis di endpoint atau komponen UI.
- **Type Safety End-to-End**: TypeScript strict mode, tanpa `any`; skema request/response API dan
  *frontend* harus sinkron.

### 2. Keamanan & Validasi Data (Zero-Trust Input)

- **Strict Input Validation**: validasi + sanitasi body, query params, dan header di sisi server
  memakai skema (Zod / Valibot / Pydantic).
- **Authentication & Authorization**: verifikasi identitas dan kepemilikan data (RBAC / cek `userId`)
  di setiap endpoint sensitif; cegah IDOR.
- **Secrets Management**: tanpa kredensial *hardcode*; wajib *environment variables* + `.env.example`.

### 3. Desain API & Penanganan Error

- **Konsistensi Kontrak API**: RESTful + status code tepat (`200 201 400 401 403 404 422 500`).
- **Centralized Error Handling**: format seragam
  `{ success: false, error: { code, message, details } }`; tanpa *stack trace* ke klien di produksi.
- **Rate Limiting & Pagination**: pagination (cursor / limit-offset) untuk daftar besar.

### 4. Performa & Integritas Database

- **Anti N+1 Query**: *eager loading*, *join*, atau *batching* untuk data berelasi.
- **Database Transactions**: operasi multi-tabel dibungkus transaksi ACID.
- **Indexing**: index pada kolom yang dipakai `WHERE`, `ORDER BY`, pencarian, dan *foreign keys*.

## BAGIAN 3: ALUR KERJA AGEN (WORKFLOW)

1. **Plan Before Coding**: petakan struktur folder, skema database/API, dan hierarki komponen sebelum
   menulis kode fitur baru.
2. **Modular & Reusable**: pecah file panjang; satu modul untuk satu tanggung jawab.
3. **Self-Verification**: setelah selesai, cek ulang *type error*, *broken import*, celah validasi,
   dan tampilan yang terpotong di layar kecil.

## PETA BERLAKU DI PROYEK INI

Isi lengkap + tabel titik temu dengan blacklist anti-AI-look ada di `AGENTS.md` bagian "PETA BERLAKU
DI PROYEK INI". Ringkasnya, yang menang di repo ini:

- Font: `Fraunces` + `Public Sans` + `IBM Plex Mono` (Inter & Plus Jakarta Sans masuk daftar yang
  dilarang; Geist/JetBrains Mono masih boleh).
- Permukaan: kertas krem berpigmen, bukan `#FFFFFF`; putih hanya ubin monogram kecil.
- Garis struktural 1px, geometri dekoratif mulai 2px; bayangan tombol tetap offset solid, bukan blur.
- Skeleton/Empty/Error + optimistic + toast baru diberlakukan begitu endpoint pesan aktif, supaya tidak
  menjadi kode mati di situs statis.
