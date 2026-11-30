# Portofolio Yosea Kristiawan

Situs portofolio satu halaman: Next.js 16 App Router, TypeScript strict, Tailwind CSS 4, dan satu
endpoint pesan untuk form kontak. Isi karya diambil dari proyek nyata (BK Telsa, SIA Manajemen Siswa,
AskTunas) sehingga tidak ada teks contoh.

Situs produksi: <https://portofolio-yosea.vercel.app> — otomatis ter-deploy dari branch `main` lewat
Vercel. Form kontak memakai penyimpanan memori karena `DATABASE_URL` belum dipasang.

## Menjalankan

```bash
npm install
npm run dev            # http://localhost:3000
```

Build dan jalankan seperti produksi:

```bash
npm run build
npm run start         # http://localhost:3000
```

Tanpa variabel lingkungan apa pun situs sudah jalan; pesan dari form masuk ke memori proses dan hilang
saat server berhenti. Untuk menyimpan pesan ke PostgreSQL:

```bash
copy .env.example .env.local   # lalu isi DATABASE_URL
psql "$DATABASE_URL" -f db/001-pesan.sql
```

## Struktur

```
app/
  page.tsx              enam bagian satu layar
  globals.css           token warna, tipe, jarak, gerak + komponen (.btn .kartu .tile-yk .adegan)
  api/pesan/route.ts    controller: baca request, panggil servis, format JSON
components/
  kepala.tsx  kontak.tsx  seling-tema.tsx
lib/
  konten.ts            satu-satunya tempat isi teks dan angka karya
  env.ts               validasi variabel lingkungan
  pesan/
    skema.ts    sanitasi + aturan zod
    servis.ts   alur bisnis: batas laju, validasi, umpan bot
    repositori.ts  driver memori dan driver PostgreSQL
    batas.ts    hitungan permintaan per alamat
    galat.ts    kelas galat + pembungkus respons
db/001-pesan.sql       tabel pesan dan index
_verif/                suite verifikasi (lihat bawah)
```

## Kontrak API

`POST /api/pesan` dengan body JSON `{ nama, email, isi, situs }`. Kolom `situs` adalah umpan bot:
diisi = ditolak.

| Keadaan | Status | Bentuk respons |
| --- | --- | --- |
| Pesan diterima | `201` | `{ success: true, data: { id, nama, email, dibuat } }` |
| Isian tidak sah | `422` | `{ success: false, error: { code: "VALIDASI_GAGAL", message, details: [{ bidang, pesan }] } }` |
| Umpan bot terisi | `400` | `{ success: false, error: { code: "DITOLAK", ... } }` |
| Lebih dari 5 pesan per 15 menit per alamat | `429` | `{ success: false, error: { code: "TERLALU_SERING", ... } }` |
| Metode selain POST | `405` | ditangani Next.js |

Batas laju dihitung di dalam proses, jadi tiap instans serverless punya hitungannya sendiri.

## Verifikasi

Ketiga skrip ini memakai Chrome yang terpasang lewat CDP, dan butuh server produksi hidup di port 3311:

```bash
npx next start -p 3311
node _verif/uji-fungsi.mjs       # 75 periksa: tema, hero 3D, indeks karya, menu, form, kontrak API, reduced motion
node _verif/ukur-tampilan.mjs    # 4 lebar x 2 tema: luber, teks kecil, kontras, permukaan putih, cakupan emas
node _verif/ambil-bagian.mjs     # tangkapan per bagian ke _verif/bagian/ untuk dinilai dengan mata
node _verif/ambil-karya.mjs      # potret layar asli karya ke _verif/karya/ (sumber public/karya/)
```

Hasil terakhir: 75 lulus / 0 gagal, delapan baris tampilan nol semua, cakupan warna emas 0,03–0,07%.
Tangkapan layar di `public/karya/` dipotret dari layar yang benar-benar tampil: halaman masuk BK Telsa
di produksi dan beranda AskTunas dari hasil build lokal. Baris karya tanpa gambar melebarkan kolom
teksnya, tidak memakai tempat kosong.

Aturan kerja dan titik temunya dengan gaya desain yang dipakai ada di `AGENTS.md` dan
`.qoder/rules/engineering-standards.md`.
