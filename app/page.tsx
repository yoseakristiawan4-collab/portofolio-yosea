import Image from "next/image";
import Kepala from "@/components/kepala";
import Kontak from "@/components/kontak";
import { identitas, karya, keahlian, langkah } from "@/lib/konten";

export default function Rumah() {
  return (
    <>
      <Kepala />
      <main id="atas" className="flex-1">
        {/* ── Sampul: teks rata kiri, adegan 3D di kolom kanan ── */}
        <section className="sampul bg-paper">
          <div className="wadah grid items-center gap-6 lg:grid-cols-12 lg:gap-0">
            <div className="min-w-0 lg:col-span-6">
              <p className="eyebrow m-0">Portofolio {identitas.tahun}</p>
              <h1 className="mt-4 text-display font-display text-ink lg:mt-6">{identitas.nama}</h1>
              <p className="mt-5 max-w-xl text-lead text-muted lg:mt-7">
                {identitas.ringkas} Saat ini kelas {identitas.kelas} di {identitas.sekolah}.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 lg:mt-10">
                <a href="#karya" className="btn btn-utama">
                  Lihat karya
                  <span aria-hidden>&rarr;</span>
                </a>
                <a href="#kontak" className="btn btn-garis">
                  Kirim pesan
                </a>
              </div>
              <dl className="m-0 mt-6 grid grid-cols-3 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-12 lg:mt-12">
                {[
                  { k: "Proyek", v: "3 aplikasi" },
                  { k: "Status", v: "Aktif mencari proyek" },
                  { k: "Dipakai sekolah", v: "BK Telsa" },
                ].map((m) => (
                  <div key={m.k} className="min-w-0">
                    <dt className="text-label text-faint">{m.k}</dt>
                    <dd className="m-0 mt-1 text-caption font-medium text-ink">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="adegan lg:col-span-6 lg:col-start-7">
              <div className="adegan-dalam">
                <span className="cincin cincin-1" aria-hidden />
                <span className="cincin cincin-2" aria-hidden />
                <span className="cincin cincin-3" aria-hidden />
                <span className="cincin cincin-4" aria-hidden />
                <span className="kertas kertas-1" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
                <span className="kertas kertas-2" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
                <span className="tile-yk ubin-inisial">{identitas.inisial}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Tentang ── */}
        <section className="bagian bg-surface">
          <div className="wadah grid gap-16 lg:grid-cols-12 lg:gap-0">
            <div className="min-w-0 lg:col-span-5">
              <h2 className="text-sub">Cara saya bekerja</h2>
              <p className="mt-6 max-w-md text-body text-muted">
                Saya mulai dari data: tabel apa yang harus ada, dan siapa yang boleh membacanya.
                Layar saya kerjakan setelah struktur itu jelas.
              </p>
            </div>
            <ul className="m-0 grid list-none gap-8 p-0 lg:col-span-6 lg:col-start-7">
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
                <li key={b.j} className="flex gap-6">
                  <span className="font-mono text-label text-faint">{b.j}</span>
                  <div className="min-w-0">
                    <h3 className="text-title">{b.t}</h3>
                    <p className="mt-2 text-body text-muted">{b.u}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Karya: indeks editorial, satu baris per proyek ─────── */}
        <section id="karya" className="bagian scroll-mt-24 bg-paper">
          <div className="wadah">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-sub">Karya</h2>
              <p className="m-0 max-w-sm text-body text-muted">
                Tiga proyek yang saya kerjakan dari rancangan sampai berjalan.
              </p>
            </div>

            <ol className="m-0 mt-16 list-none p-0">
              {karya.map((k) => (
                <li key={k.kode} className="baris-karya">
                  <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className={`min-w-0 ${k.gambar ? "lg:col-span-7" : "lg:col-span-12"}`}>
                      <p className="eyebrow m-0 flex items-center gap-4">
                        <span className="angka">{k.kode}</span>
                        <span aria-hidden className="h-px w-10 bg-line-strong" />
                        <span>
                          {k.tahun} &middot; {k.status}
                        </span>
                      </p>

                      <h3 className="mt-5 text-title">{k.nama}</h3>
                      <p className={`m-0 mt-5 text-body text-ink ${k.gambar ? "max-w-2xl" : "max-w-3xl"}`}>
                        {k.ringkas}
                      </p>
                      <p className="m-0 mt-4 text-label text-faint">{k.peran}</p>

                      <dl
                        className={`m-0 mt-10 grid gap-x-8 gap-y-6 ${
                          k.gambar ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"
                        }`}
                      >
                        {k.bukti.map((b) => (
                          <div key={b.label} className="min-w-0">
                            <dt className="text-label text-faint">{b.label}</dt>
                            <dd
                              className={`m-0 mt-2 angka ${
                                b.kode
                                  ? "font-mono text-caption leading-snug text-ink"
                                  : "font-display text-bukti font-medium text-ink"
                              }`}
                            >
                              {b.nilai}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <p className="m-0 mt-10 font-mono text-label leading-relaxed text-faint">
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

        {/* ── Keahlian ── */}
        <section id="keahlian" className="bagian scroll-mt-24 bg-surface">
          <div className="wadah">
            <h2 className="text-sub">Keahlian</h2>
            <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
              {keahlian.map((g) => (
                <div key={g.gugus} className="min-w-0 lg:col-span-4">
                  <h3 className="font-mono text-label font-medium text-ink">{g.gugus}</h3>
                  <ul className="m-0 mt-6 grid list-none gap-5 p-0">
                    {g.isi.map((s) => (
                      <li key={s.nama} className="grid gap-1">
                        <span className="text-body font-medium text-ink">{s.nama}</span>
                        <span className="text-label text-faint">{s.taraf}</span>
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
          <div className="wadah grid gap-16 lg:grid-cols-12 lg:gap-0">
            <h2 className="text-sub min-w-0 lg:col-span-4">Perjalanan</h2>
            <ol className="m-0 mt-0 grid list-none gap-0 p-0 lg:col-span-7 lg:col-start-5">
              {langkah.map((l, i) => (
                <li key={l.judul} className="relative grid gap-1 pb-12 pl-10 last:pb-0">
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
            <div className="mt-12">
              <Kontak />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-paper">
        <div className="wadah flex flex-wrap items-center justify-between gap-6 py-16">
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
