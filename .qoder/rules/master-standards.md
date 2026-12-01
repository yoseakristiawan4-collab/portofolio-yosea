---
name: master-standards
description: Standar permanen lintas tugas — art direction editorial, larangan anti-AI-slop, clean architecture backend, dan siklus audit-kritik-polish dengan verifikasi terukur.
trigger: always_on
alwaysApply: true
---

# Master Standards — berlaku permanen di repo ini

Baseline lintas tugas untuk frontend maupun backend. Kalau isinya bertabrakan dengan rasa visual
repo ini, tabel titik temu di `AGENTS.md` bagian "PETA BERLAKU DI PROYEK INI" yang menang; berkas
ini tidak mengulang perdebatan yang sudah diputuskan di sana.

## 1. Frontend & art direction

- Minimalis editorial: rata kiri (`text-left`), grid terbuka, garis batas struktural 1px netral
  transparan; permukaan bertingkat halus, tanpa *drop-shadow* blur tebal.
- Palet monokrom + **maksimal satu aksen tajam** untuk Primary CTA dan status aktif.
  (Di repo ini: kertas krem berpigmen + navy; aksen emas hanya fokus/hover, terukur <0,1% piksel.)
- Tipografi: sans tajam dengan `tracking-tight` untuk teks, `monospace` untuk angka/badge/metrik
  dengan `tabular-nums`; judul ber-`leading` rapat.
  (Repo ini: Fraunces display + Public Sans + IBM Plex Mono.)
- Micro-interaction `duration-150/200 ease-out`: ubah border/latar atau geser mikro
  (`-translate-y-0.5`), bukan `scale` berlebihan.
- Setiap tampilan data wajib punya **Skeleton Loader**, **Empty State** (ikon minimalis + tombol
  aksi), dan **Error State** (pesan ramah + Retry), plus *optimistic update* + toast untuk aksi cepat.
  Berlaku begitu ada pengambilan data; jangan menulis kode mati untuk halaman statis.

## 2. Anti-AI-slop (dilarang keras)

- Gradien ungu/biru generik, glow, dan *drop-shadow* tebal.
- Kartu kotak-kotak klise yang berulang sebagai ornamen tanpa fungsi.
- Teks dummy ("Lorem ipsum", "Acme Corp") dan angka klaim yang tidak bisa dibuktikan.

## 3. Backend & clean architecture

- Pisahkan Controller (route) → Service (aturan bisnis) → Repository (akses data); jangan menumpuk
  logika bisnis di endpoint atau komponen UI.
- Strict typing tanpa `any`; skema request/response sinkron ujung ke ujung.
- Validasi semua input di server dengan skema (Zod); error terpusat berformat seragam
  `{ success: false, error: { code, message, details } }`; status code RESTful yang tepat; tanpa
  stack trace bocor ke klien di produksi.
- Cegah N+1 (join/batching), bungkus tulis multi-tabel dalam transaksi, index pada kolom yang
  dipakai saring/urut/FK.
- Secret hanya lewat environment variable + `.env.example`; tanpa kredensial hardcode.

## 4. Siklus kerja tiap tugas

1. **Audit**: baca keadaan nyata (berkas, dependensi, pixel terukur) sebelum menulis kode.
2. **Critique**: cari cacat hierarki, spasi, kontras, dan celah validasi dengan angka, bukan perasaan.
3. **Polish**: perbaiki yang nyata cacat, verifikasi ulang lewat build + linter + suite.
4. **Inspeksi render** di 1440px dan 375px sebelum melapor selesai.
