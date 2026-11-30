"use client";

import { useState } from "react";
import { identitas } from "@/lib/konten";

type Galat = { nama?: string; email?: string; pesan?: string };
type Status = "diam" | "mengirim" | "sukses" | "galat";

const polEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Kontak() {
  const [nilai, setNilai] = useState({ nama: "", email: "", pesan: "", situs: "" });
  const [galat, setGalat] = useState<Galat>({});
  const [status, setStatus] = useState<Status>("diam");
  const [pesanServer, setPesanServer] = useState("");
  const [tautan, setTautan] = useState("");

  function periksa(v: typeof nilai): Galat {
    const g: Galat = {};
    if (v.nama.trim().length < 2) g.nama = "Tulis nama minimal dua huruf.";
    if (!polEmail.test(v.email.trim())) g.email = "Format email belum benar.";
    if (v.pesan.trim().length < 12) g.pesan = "Ceritakan kebutuhanmu minimal 12 huruf.";
    return g;
  }

  function tautanEmail(v: typeof nilai) {
    const subjek = `Pesan portofolio dari ${v.nama.trim()}`;
    const badan = `${v.pesan.trim()}\n\nBalas ke: ${v.email.trim()}`;
    return `mailto:${identitas.email}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(badan)}`;
  }

  async function kirim(e?: { preventDefault(): void }) {
    e?.preventDefault();
    const g = periksa(nilai);
    setGalat(g);
    if (Object.keys(g).length) {
      setStatus("diam");
      setPesanServer("");
      setTautan("");
      return;
    }

    setStatus("mengirim");
    setPesanServer("");
    try {
      const respons = await fetch("/api/pesan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nama: nilai.nama,
          email: nilai.email,
          isi: nilai.pesan,
          situs: nilai.situs,
        }),
      });
      const hasil = (await respons.json()) as {
        success: boolean;
        error?: { code: string; message: string; details: { bidang: string; pesan: string }[] | null };
      };
      if (!hasil.success) {
        const rincian = hasil.error?.details ?? [];
        if (rincian.length) {
          const peta: Record<string, keyof Galat> = { nama: "nama", email: "email", isi: "pesan" };
          const baru: Galat = {};
          for (const r of rincian) {
            const kunci = peta[r.bidang];
            if (kunci) baru[kunci] = r.pesan;
          }
          setGalat(baru);
        }
        setStatus("galat");
        setPesanServer(hasil.error?.message ?? "Pesan gagal dikirim.");
        return;
      }
      setTautan(tautanEmail(nilai));
      setStatus("sukses");
    } catch {
      setStatus("galat");
      setPesanServer("Koneksi ke server gagal. Periksa jaringan lalu coba lagi.");
    }
  }

  const kelasBidang =
    "w-full min-h-[44px] rounded-[3px] border border-line bg-paper px-3 text-body text-ink transition-[border-color] duration-150 placeholder:text-faint hover:border-line-strong";

  const kelasLabel = "text-label font-medium text-muted";

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-0">
      <div className="min-w-0 lg:col-span-5">
        <p className="m-0 max-w-md text-lead text-muted">
          Tulis pesan kalau kamu butuh orang yang paham aplikasi sekolah, atau ingin mengerjakan
          tugas bersama. Saya balas lewat email.
        </p>
        <dl className="m-0 mt-10 grid gap-5 text-caption">
          <div className="flex flex-wrap items-baseline gap-x-4">
            <dt className={`w-20 ${kelasLabel}`}>Email</dt>
            <dd className="m-0">
              <a href={`mailto:${identitas.email}`} className="tautan-garis font-medium text-ink">
                {identitas.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-4">
            <dt className={`w-20 ${kelasLabel}`}>GitHub</dt>
            <dd className="m-0">
              <a
                href={identitas.github}
                target="_blank"
                rel="noreferrer"
                className="tautan-garis font-medium text-ink"
              >
                {identitas.github.replace("https://", "")}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-4">
            <dt className={`w-20 ${kelasLabel}`}>Sekolah</dt>
            <dd className="m-0 max-w-sm text-balance font-medium text-ink">
              {identitas.sekolah}, {identitas.kelas}
            </dd>
          </div>
        </dl>
      </div>

      <form onSubmit={kirim} noValidate className="kartu p-8 sm:p-10 lg:col-span-6 lg:col-start-7">
        <div className="grid gap-6">
          <label className="grid gap-2">
            <span className={kelasLabel}>Nama</span>
            <input
              className={kelasBidang}
              value={nilai.nama}
              onChange={(e) => setNilai({ ...nilai, nama: e.target.value })}
              aria-invalid={Boolean(galat.nama)}
              placeholder="Nama kamu"
            />
            {galat.nama && <span role="alert" className="text-caption text-ink">{galat.nama}</span>}
          </label>

          <label className="grid gap-2">
            <span className={kelasLabel}>Email</span>
            <input
              className={kelasBidang}
              type="email"
              value={nilai.email}
              onChange={(e) => setNilai({ ...nilai, email: e.target.value })}
              aria-invalid={Boolean(galat.email)}
              placeholder="nama@surel.com"
            />
            {galat.email && <span role="alert" className="text-caption text-ink">{galat.email}</span>}
          </label>

          <label className="grid gap-2">
            <span className={kelasLabel}>Pesan</span>
            <textarea
              className={`${kelasBidang} min-h-28 resize-y py-3`}
              value={nilai.pesan}
              onChange={(e) => setNilai({ ...nilai, pesan: e.target.value })}
              aria-invalid={Boolean(galat.pesan)}
              placeholder="Butuh apa, dan kapan tenggatnya?"
            />
            {galat.pesan && <span role="alert" className="text-caption text-ink">{galat.pesan}</span>}
          </label>

          {/* Umpan bot: kolom ini tidak pernah terlihat di layar. */}
          <input
            aria-hidden
            tabIndex={-1}
            autoComplete="off"
            className="sr-only"
            value={nilai.situs}
            onChange={(e) => setNilai({ ...nilai, situs: e.target.value })}
          />

          <div className="flex flex-wrap items-center gap-6">
            {status === "sukses" ? (
              <a href={tautan} data-uji="tautan-email" className="btn btn-utama">
                Buka aplikasi email
                <span aria-hidden>&rarr;</span>
              </a>
            ) : (
              <button
                type="submit"
                className="btn btn-utama disabled:cursor-not-allowed disabled:opacity-60"
                disabled={status === "mengirim"}
                aria-busy={status === "mengirim"}
                data-uji="kirim"
              >
                {status === "mengirim" ? "Mengirim" : "Susun email"}
                <span aria-hidden>&rarr;</span>
              </button>
            )}
            {status === "galat" && (
              <button type="button" className="btn btn-garis" onClick={kirim}>
                Coba lagi
              </button>
            )}
          </div>

          <p aria-live="polite" className="m-0 max-w-xs text-caption text-faint" data-uji="status">
            {status === "mengirim"
              ? "Pesan dikirim ke server."
              : status === "sukses"
                ? "Pesan kamu tercatat di server dan sudah tersusun. Tautan di atas membuka aplikasi email kamu."
                : status === "galat"
                  ? pesanServer
                  : "Pesan juga tersimpan di server situs ini, bukan hanya di aplikasi email kamu."}
          </p>
        </div>
      </form>
    </div>
  );
}
