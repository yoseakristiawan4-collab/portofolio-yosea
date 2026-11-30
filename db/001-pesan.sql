-- Tabel pesan form kontak. Jalankan sekali: psql "$DATABASE_URL" -f db/001-pesan.sql
create table if not exists pesan (
  id bigserial primary key,
  nama text not null,
  email text not null,
  isi text not null,
  dibuat timestamptz not null default now()
);

-- Daftar pesan dibaca terbaru dulu; email dipakai untuk menyaring per pengirim.
create index if not exists pesan_dibuat_idx on pesan (dibuat desc);
create index if not exists pesan_email_idx on pesan (email);
