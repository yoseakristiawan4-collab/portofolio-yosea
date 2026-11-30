import Kepala from "@/components/kepala";
import Kontak from "@/components/kontak";
import Naik from "@/components/naik";
import { identitas, karya, keahlian, langkah } from "@/lib/konten";

export default function Rumah() {
  return (
    <>
      <Kepala />
      <main id="atas" className="flex-1">
        {/* ── Hero editorial: rata kiri, adegan 3D di kanan ── */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="eyebrow m-0">
                Portofolio {new Date().getFullYear()} &middot; {identitas.kelas}
              </p>
              <h1 className="mt-6 text-display font-display text-ink">{identitas.nama}</h1>
              <p className="mt-6 max-w-xl text-lead text-muted">
                {identitas.ringkas} Kelas {identitas.kelas} jurusan PPLG di {identitas.sekolah}.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#karya" className="btn btn-utama">
                  Lihat karya
                  <span aria-hidden>&rarr;</span>
                </a>
                <a href="#kontak" className="btn btn-garis">
                  Kirim pesan
                </a>
              </div>
              <dl className="m-0 mt-12 flex flex-wrap gap-x-12 gap-y-4 border-t border-line pt-6">
                {[
                  { k: "Bidang", v: "Web penuh" },
                  { k: "Status", v: "Aktif mencari proyek" },
                  { k: "Dipakai sekolah", v: "BK Telsa" },
                ].map((m) => (
                  <div key={m.k}>
                    <dt className="font-mono text-label uppercase tracking-[0.16em] text-faint">
                      {m.k}
                    </dt>
                    <dd className="m-0 mt-1 text-caption font-semibold text-ink">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="adegan mx-auto w-full max-w-sm lg:max-w-md">
              <div className="adegan-dalam">
                <span className="cincin cincin-1" aria-hidden />
                <span className="cincin cincin-2" aria-hidden />
                <span className="cincin cincin-3" aria-hidden />
                <span className="ubin-inisial">{identitas.inisial}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Tentang ── */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
              <Naik>
                <h2 className="text-sub">Cara saya bekerja</h2>
                <p className="mt-6 text-body text-muted">
                  Saya mulai dari data: tabel apa yang harus ada, siapa yang boleh membacanya, dan
                  apa yang tercatat ketika ada yang menulis. Setelah itu baru layarnya.
                </p>
              </Naik>
              <Naik jeda={80}>
                <ul className="m-0 grid list-none gap-6 p-0">
                  {[
                    {
                      j: "01",
                      t: "Bukti, bukan dugaan",
                      u: "Tiap klaim saya uji lewat basis data dan peramban. Angka yang tidak terukur saya tulis sebagai belum terbukti.",
                    },
                    {
                      j: "02",
                      t: "Satu layar, satu ide",
                      u: "Tata letak disusun dari jarak yang sama dan skala tipe yang sedikit. Tidak ada hiasan yang tidak punya fungsi.",
                    },
                    {
                      j: "03",
                      t: "Peran menjaga data",
                      u: "Saringan baca dipasang di sisi server, sehingga menebak nomor identitas lewat URL tidak menambah yang bisa dilihat.",
                    },
                  ].map((b) => (
                    <li key={b.j} className="flex gap-6 border-t border-line pt-6">
                      <span className="font-mono text-label tracking-[0.16em] text-gold-ink">
                        {b.j}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-title">{b.t}</h3>
                        <p className="mt-2 text-caption text-muted">{b.u}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Naik>
            </div>
          </div>
        </section>

        {/* ── Karya ── */}
        <section id="karya" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <h2 className="text-sub">Karya</h2>
            <p className="m-0 max-w-sm text-caption text-muted">
              Tiga proyek yang saya kerjakan dari rancangan sampai berjalan.
            </p>
          </div>

          <div className="m-0 mt-12 grid gap-8 p-0">
            {karya.map((k, i) => (
              <Naik key={k.kode} jeda={i * 60}>
                <article className="kartu kartu-angkat grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.28fr)_minmax(0,1fr)] lg:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-label uppercase tracking-[0.16em] text-faint">
                      {k.kode} &middot; {k.tahun}
                    </p>
                    <h3 className="mt-3 text-title">{k.nama}</h3>
                    <p className="mt-2 inline-flex items-center gap-2 text-caption font-semibold text-gold-ink">
                      <span aria-hidden className="inline-block h-2 w-2 rounded-[1px] bg-gold" />
                      {k.status}
                    </p>
                    <p className="mt-4 font-mono text-label leading-relaxed text-faint">
                      {k.peran}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="m-0 text-body text-muted">{k.ringkas}</p>

                    <dl className="m-0 mt-6 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-4">
                      {k.bukti.map((b) => (
                        <div key={b.label} className="min-w-0">
                          <dt className="font-mono text-label uppercase tracking-[0.14em] text-faint">
                            {b.label}
                          </dt>
                          <dd className="m-0 mt-1 font-display text-[1.0625rem] font-semibold text-ink">
                            {b.nilai}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                      {k.tumpukan.map((t) => (
                        <span key={t} className="font-mono text-label uppercase tracking-[0.14em] text-muted">
                          {t}
                        </span>
                      ))}
                    </div>

                    {k.tautan && (
                      <div className="mt-6 flex flex-wrap gap-4">
                        {k.tautan.map((t) => (
                          <a
                            key={t.href}
                            href={t.href}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-garis !min-h-10 text-caption"
                          >
                            {t.teks}
                            <span aria-hidden>&nearr;</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Naik>
            ))}
          </div>
        </section>

        {/* ── Keahlian ── */}
        <section
          id="keahlian"
          className="scroll-mt-24 border-y border-line bg-surface"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-8">
            <h2 className="text-sub">Keahlian</h2>
            <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-16">
              {keahlian.map((g, i) => (
                <Naik key={g.gugus} jeda={i * 60}>
                  <div>
                    <h3 className="border-b border-line-strong pb-3 font-mono text-label font-medium uppercase tracking-[0.18em] text-gold-ink">
                      {g.gugus}
                    </h3>
                    <ul className="m-0 mt-5 grid list-none gap-4 p-0">
                      {g.isi.map((s) => (
                        <li key={s.nama} className="grid gap-1">
                          <span className="text-caption font-semibold text-ink">{s.nama}</span>
                          <span className="font-mono text-label uppercase tracking-[0.14em] text-faint">
                            {s.taraf}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Naik>
              ))}
            </div>
          </div>
        </section>

        {/* ── Perjalanan ── */}
        <section id="perjalanan" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20 lg:px-8">
          <h2 className="text-sub">Perjalanan</h2>
          <ol className="m-0 mt-12 grid list-none gap-0 p-0">
            {langkah.map((l, i) => (
              <li key={l.judul} className="relative grid gap-2 pb-10 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-[1px] bg-gold"
                  style={{ boxShadow: "0 0 0 2px var(--paper)" }}
                />
                {i < langkah.length - 1 && (
                  <span aria-hidden className="absolute left-[4px] top-6 bottom-0 w-[2px] bg-line-strong" />
                )}
                <p className="m-0 font-mono text-label uppercase tracking-[0.16em] text-faint">
                  {l.waktu}
                </p>
                <h3 className="mt-1 text-title">{l.judul}</h3>
                <p className="m-0 mt-1 max-w-2xl text-caption text-muted">{l.tubuh}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Kontak ── */}
        <section id="kontak" className="scroll-mt-24 border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-8">
            <h2 className="text-sub">Kontak</h2>
            <div className="mt-10">
              <Kontak />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10 lg:px-8">
          <p className="m-0 text-caption text-faint">
            {identitas.nama} &middot; {identitas.sekolah}
          </p>
          <nav aria-label="Tautan luar" className="flex flex-wrap items-center gap-6">
            {[
              { t: "Email", h: `mailto:${identitas.email}` },
              { t: "GitHub", h: identitas.github },
              { t: "BK Telsa", h: "https://bk-telsa.vercel.app" },
              { t: "Ke atas", h: "#atas" },
            ].map((l) => (
              <a
                key={l.t}
                href={l.h}
                target={l.h.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="tautan-garis text-caption font-semibold text-ink"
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
