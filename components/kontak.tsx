"use client";

import { useState, type FormEvent } from "react";
import { identitas } from "@/lib/konten";

type Galat = { nama?: string; email?: string; pesan?: string };

const polEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Kontak() {
  const [nilai, setNilai] = useState({ nama: "", email: "", pesan: "" });
  const [galat, setGalat] = useState<Galat>({});
  const [tautan, setTautan] = useState("");

  function periksa(v: typeof nilai): Galat {
    const g: Galat = {};
    if (v.nama.trim().length < 2) g.nama = "Tulis nama minimal dua huruf.";
    if (!polEmail.test(v.email.trim())) g.email = "Format email belum benar.";
    if (v.pesan.trim().length < 12) g.pesan = "Ceritakan kebutuhanmu minimal 12 huruf.";
    return g;
  }

  function kirim(e: FormEvent) {
    e.preventDefault();
    const g = periksa(nilai);
    setGalat(g);
    if (Object.keys(g).length) {
      setTautan("");
      return;
    }
    const subjek = `Pesan portofolio dari ${nilai.nama.trim()}`;
    const badan = `${nilai.pesan.trim()}\n\nBalas ke: ${nilai.email.trim()}`;
    setTautan(
      `mailto:${identitas.email}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(badan)}`,
    );
  }

  const kelasBidang =
    "w-full min-h-[42px] rounded-[3px] border border-line bg-surface px-3 text-body text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-faint hover:border-line-strong";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <div>
        <p className="m-0 text-lead text-muted">
          Tertarik kerja sama, tugas bersama, atau perlu orang yang memahami aplikasi sekolahmu
          sendiri? Kirim pesan.
        </p>
        <dl className="m-0 mt-8 grid gap-4 text-caption">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <dt className="font-mono text-label uppercase tracking-[0.16em] text-faint w-20">
              Email
            </dt>
            <dd className="m-0">
              <a href={`mailto:${identitas.email}`} className="tautan-garis font-semibold text-ink">
                {identitas.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <dt className="font-mono text-label uppercase tracking-[0.16em] text-faint w-20">
              GitHub
            </dt>
            <dd className="m-0">
              <a
                href={identitas.github}
                target="_blank"
                rel="noreferrer"
                className="tautan-garis font-semibold text-ink"
              >
                {identitas.github.replace("https://", "")}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <dt className="font-mono text-label uppercase tracking-[0.16em] text-faint w-20">
              Sekolah
            </dt>
            <dd className="m-0 max-w-sm text-balance font-semibold text-ink">
              {identitas.sekolah}, {identitas.kelas}
            </dd>
          </div>
        </dl>
      </div>

      <form onSubmit={kirim} noValidate className="kartu p-6 sm:p-8">
        <div className="grid gap-5">
          <label className="grid gap-2">
            <span className="font-mono text-label uppercase tracking-[0.16em] text-gold-ink">
              Nama
            </span>
            <input
              className={kelasBidang}
              value={nilai.nama}
              onChange={(e) => setNilai({ ...nilai, nama: e.target.value })}
              aria-invalid={Boolean(galat.nama)}
              placeholder="Nama kamu"
            />
            {galat.nama && <span role="alert" className="text-caption text-gold-ink">{galat.nama}</span>}
          </label>

          <label className="grid gap-2">
            <span className="font-mono text-label uppercase tracking-[0.16em] text-gold-ink">
              Email
            </span>
            <input
              className={kelasBidang}
              type="email"
              value={nilai.email}
              onChange={(e) => setNilai({ ...nilai, email: e.target.value })}
              aria-invalid={Boolean(galat.email)}
              placeholder="nama@surel.com"
            />
            {galat.email && <span role="alert" className="text-caption text-gold-ink">{galat.email}</span>}
          </label>

          <label className="grid gap-2">
            <span className="font-mono text-label uppercase tracking-[0.16em] text-gold-ink">
              Pesan
            </span>
            <textarea
              className={`${kelasBidang} min-h-28 resize-y py-3`}
              value={nilai.pesan}
              onChange={(e) => setNilai({ ...nilai, pesan: e.target.value })}
              aria-invalid={Boolean(galat.pesan)}
              placeholder="Butuh apa, dan kapan tenggatnya?"
            />
            {galat.pesan && <span role="alert" className="text-caption text-gold-ink">{galat.pesan}</span>}
          </label>

          <div className="flex flex-wrap items-center gap-4">
            {tautan ? (
              <a href={tautan} data-uji="tautan-email" className="btn btn-utama">
                Buka aplikasi email
                <span aria-hidden>&rarr;</span>
              </a>
            ) : (
              <button type="submit" className="btn btn-utama">
                Susun email
                <span aria-hidden>&rarr;</span>
              </button>
            )}
            <p className="m-0 max-w-xs text-caption text-faint">
              {tautan
                ? "Pesan kamu sudah tersusun. Tautan di samping membuka aplikasi email kamu, dan tidak ada server yang menyimpannya."
                : "Tidak ada server yang menyimpan pesan ini. Setelah valid, tombol berubah menjadi tautan yang membuka aplikasi email kamu."}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
