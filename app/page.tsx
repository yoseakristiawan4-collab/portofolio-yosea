import Image from "next/image";
import Kepala from "@/components/kepala";
import Kontak from "@/components/kontak";
import { identitas, karya, keahlian, langkah, type Taraf } from "@/lib/konten";

/* taraf diterjemahkan jadi tiga segmen bar, bukan kata yang diulang di tiap baris */
const segmen: Record<Taraf, number> = {
  "Dipakai tiap hari": 3,
  Sering: 2,
  Pernah: 1,
};

function Meter({ taraf }: { taraf: Taraf }) {
  const terisi = segmen[taraf];
  return (
    <span className="meter" role="img" aria-label={taraf}>
      {[3, 2, 1].map((n) => (
        <i key={n} className={n <= terisi ? "terisi" : undefined} />
      ))}
    </span>
  );
}

export default function Rumah() {
  const unggulan = karya[0];

  return (
    <>
      <Kepala />
      <main id="atas" className="flex-1">
        {/* ── Sampul: kiri janji, kanan indeks karya, bawah aplikasi yang hidup ── */}
        <section className="sampul bg-paper">
          <div className="wadah">
            <div className="grid items-start gap-y-8 lg:grid-cols-12 lg:gap-0 lg:gap-y-0">
              <div className="min-w-0 lg:col-span-7">
                <p className="eyebrow m-0">
                  {identitas.nama} &middot; {identitas.kelas}
                </p>
                {/* tanda hubung tak-putus: di 390px kata ulang ini terbelah jadi
                    "benar-" / "benar", yang terlihat seperti salah cetak */}
                <h1 className="mt-4 text-display font-display text-ink lg:mt-5">
                  Aplikasi sekolah yang benar&#8209;benar dipakai
                </h1>
                <p className="mt-5 max-w-lg text-lead text-muted lg:mt-6">{identitas.ringkas}</p>

                <div className="mt-7 flex flex-wrap items-center gap-4 lg:mt-8">
                  <a href="#karya" className="btn btn-utama">
                    Lihat karya
                    <span aria-hidden>&rarr;</span>
                  </a>
                  <a href="#kontak" className="btn btn-garis">
                    Kirim pesan
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-4 lg:col-start-9 lg:pt-1">
                <p className="eyebrow m-0">Tiga yang saya bangun</p>
                <ol className="indeks-sampul mt-4">
                  {karya.map((k) => (
                    <li key={k.kode} className="indeks-baris">
                      <a href={`#karya-${k.kode}`} className="indeks-tautan">
                        <span className="indeks-kode angka">{k.kode}</span>
                        <span className="indeks-nama">{k.nama}</span>
                        <span className="indeks-meta">
                          {k.tahun} &middot; {k.status}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {unggulan.gambar && unggulan.alamat && (
              <figure className="m-0 mt-8 lg:mt-16">
                <div className="peramban">
                  <div className="peramban-bar">
                    <span className="peramban-dot" aria-hidden />
                    <span className="peramban-dot" aria-hidden />
                    <span className="peramban-dot" aria-hidden />
                    <span className="peramban-alamat">{unggulan.alamat}</span>
                  </div>
                  <div className="peramban-layar">
                    <Image
                      src={unggulan.gambar.src}
                      alt={unggulan.gambar.alt}
                      width={1440}
                      height={900}
                      sizes="(min-width: 1280px) 1120px, 92vw"
                      quality={90}
                      priority
                      className="block h-full w-full"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 font-mono text-label leading-relaxed text-faint">
                  {unggulan.nama} &mdash; {unggulan.status.toLowerCase()} di Vercel, basis data{" "}
                  {unggulan.tumpukan[unggulan.tumpukan.length - 1]}
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* ── Cara bekerja: dua blok berdampingan dipisah satu garis ── */}
        <section className="bagian bg-surface">
          <div className="wadah">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-0">
              <h2 className="text-sub min-w-0 lg:col-span-5">Cara saya bekerja</h2>
              <p className="m-0 max-w-md text-body text-muted lg:col-span-6 lg:col-start-7 lg:pt-3">
                Saya mulai dari data: tabel apa yang harus ada, dan siapa yang boleh membacanya.
                Layar saya kerjakan setelah struktur itu jelas.
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-0 lg:mt-14">
              {[
                {
                  j: "01",
                  t: "Angka datang dari uji",
                  u: "Tiap klaim di halaman ini saya periksa lewat basis data atau peramban. Yang belum terukur saya tulis sebagai belum terbukti.",
                },
                {
                  j: "02",
                  t: "Peran menjaga data",
                  u: "Saringan baca saya pasang di sisi server, sehingga menebak nomor identitas lewat URL tidak menambah yang bisa dilihat.",
                },
              ].map((b) => (
                <div key={b.j} className="aturan flex gap-6 lg:px-14 lg:first:pl-0 lg:last:pr-0">
                  <span className="angka font-mono text-label text-faint">{b.j}</span>
                  <div className="min-w-0">
                    <h3 className="text-title">{b.t}</h3>
                    <p className="mt-3 max-w-md text-body text-muted">{b.u}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Karya: indeks editorial, satu baris per proyek ─────── */}
        <section id="karya" className="bagian scroll-mt-24 bg-paper">
          <div className="wadah">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-0">
              <h2 className="text-sub min-w-0 lg:col-span-5">Karya</h2>
              <p className="m-0 max-w-sm text-body text-muted lg:col-span-6 lg:col-start-7 lg:pt-3">
                Tiga proyek yang saya kerjakan dari rancangan sampai berjalan.
              </p>
            </div>

            <ol className="m-0 mt-10 list-none p-0 lg:mt-12">
              {karya.map((k) => (
                <li
                  key={k.kode}
                  id={`karya-${k.kode}`}
                  className="baris-karya scroll-mt-28"
                >
                  <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className={`min-w-0 ${k.gambar ? "lg:col-span-7" : "lg:col-span-12"}`}>
                      <p className="eyebrow m-0 flex items-center gap-4">
                        <span className="angka">{k.kode}</span>
                        <span aria-hidden className="h-px w-10 bg-line-strong" />
                        <span>
                          {k.tahun} &middot; {k.status}
                        </span>
                      </p>

                      <h3 className="mt-4 text-title">{k.nama}</h3>
                      <p className={`m-0 mt-4 text-body text-ink ${k.gambar ? "max-w-2xl" : "max-w-3xl"}`}>
                        {k.ringkas}
                      </p>
                      <p className="m-0 mt-3 text-label text-faint">{k.peran}</p>

                      <dl
                        className={`m-0 mt-8 grid gap-x-8 gap-y-6 ${
                          k.gambar ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"
                        }`}
                      >
                        {k.bukti.map((b) => (
                          <div key={b.label} className="min-w-0">
                            <dt className="text-label text-faint">{b.label}</dt>
                            <dd
                              className={`m-0 mt-2 angka font-mono text-bukti font-medium leading-tight text-ink ${
                                b.kode ? "break-words" : ""
                              }`}
                            >
                              {b.nilai}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <p className="m-0 mt-8 font-mono text-label leading-relaxed text-faint">
                        {k.tumpukan.join(" · ")}
                      </p>
                    </div>

                    {(k.gambar || k.tautan) && (
                      <div className="min-w-0 lg:col-span-5">
                        {k.gambar && (
                          <div className="bingkai-karya">
                            <Image
                              src={k.gambar.src}
                              alt={k.gambar.alt}
                              width={1440}
                              height={900}
                              sizes="(min-width: 1024px) 40vw, 100vw"
                              className="block h-auto w-full"
                            />
                          </div>
                        )}

                        {k.tautan && (
                          <div className={`flex flex-wrap gap-4 ${k.gambar ? "mt-6" : ""}`}>
                            {k.tautan.map((t) => (
                              <a
                                key={t.href}
                                href={t.href}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-garis !min-h-11 text-caption"
                              >
                                {t.teks}
                                <span aria-hidden>{"\u2197"}</span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Keahlian: daftar per gugus dengan bar taraf ── */}
        <section id="keahlian" className="bagian scroll-mt-24 bg-surface">
          <div className="wadah">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-0">
              <h2 className="text-sub min-w-0 lg:col-span-5">Keahlian</h2>
              <p className="m-0 max-w-sm text-body text-muted lg:col-span-6 lg:col-start-7 lg:pt-3">
                Tiga gugus alat yang saya pakai. Bar di kanan menunjukkan seberapa sering.
              </p>
            </div>

            <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-3 lg:gap-10">
              {keahlian.map((g) => (
                <div key={g.gugus} className="min-w-0">
                  <h3 className="eyebrow m-0 font-medium text-ink">{g.gugus}</h3>
                  <ul className="m-0 mt-5 list-none p-0">
                    {g.isi.map((s) => (
                      <li
                        key={s.nama}
                        className="flex items-center justify-between gap-6 border-t border-line py-3 last:border-b"
                      >
                        <span className="min-w-0 text-caption text-ink">{s.nama}</span>
                        <Meter taraf={s.taraf} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Perjalanan ── */}
        <section id="perjalanan" className="bagian scroll-mt-24 bg-paper">
          <div className="wadah grid gap-12 lg:grid-cols-12 lg:gap-0">
            <h2 className="text-sub min-w-0 lg:col-span-4">Perjalanan</h2>
            <ol className="m-0 grid list-none gap-0 p-0 lg:col-span-7 lg:col-start-5">
              {langkah.map((l, i) => (
                <li key={l.judul} className="relative grid gap-1 pb-10 pl-10 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute left-0 top-2 h-2.5 w-2.5 rounded-[1px] bg-navy"
                    style={{ boxShadow: "0 0 0 3px var(--paper)" }}
                  />
                  {i < langkah.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-[4px] top-5 w-[2px] bg-line-strong"
                    />
                  )}
                  <p className="m-0 font-mono text-label text-faint">{l.waktu}</p>
                  <h3 className="mt-1 text-title">{l.judul}</h3>
                  <p className="m-0 mt-2 max-w-2xl text-body text-muted">{l.tubuh}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Kontak ── */}
        <section id="kontak" className="bagian scroll-mt-24 bg-surface">
          <div className="wadah">
            <h2 className="text-sub">Kontak</h2>
            <div className="mt-10 lg:mt-12">
              <Kontak />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-paper">
        <div className="wadah flex flex-wrap items-center justify-between gap-6 py-14">
          <p className="m-0 text-caption text-faint">
            {identitas.nama} &middot; {identitas.sekolah}
          </p>
          <nav aria-label="Tautan luar" className="flex flex-wrap items-center gap-8">
            {[
              { t: "Email", h: `mailto:${identitas.email}` },
              { t: "GitHub", h: identitas.github },
              { t: "BK Telsa", h: "https://bk-telsa.vercel.app" },
            ].map((l) => (
              <a
                key={l.t}
                href={l.h}
                target={l.h.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="tautan-garis text-caption font-medium text-ink"
              >
                {l.t}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
