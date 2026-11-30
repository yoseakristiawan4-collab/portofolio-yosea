"use client";

import { useEffect, useState } from "react";
import SelingTema from "./seling-tema";
import { identitas } from "@/lib/konten";

const menu = [
  { id: "karya", teks: "Karya" },
  { id: "keahlian", teks: "Keahlian" },
  { id: "perjalanan", teks: "Perjalanan" },
  { id: "kontak", teks: "Kontak" },
];

export default function Kepala() {
  const [aktif, setAktif] = useState("");
  const [buka, setBuka] = useState(false);
  const [mengecil, setMengecil] = useState(false);

  useEffect(() => {
    const pengamat = new IntersectionObserver(
      (masukan) => {
        const tampak = masukan
          .filter((m) => m.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (tampak) setAktif(tampak.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );
    for (const m of menu) {
      const el = document.getElementById(m.id);
      if (el) pengamat.observe(el);
    }
    return () => pengamat.disconnect();
  }, []);

  useEffect(() => {
    const padaScroll = () => setMengecil(window.scrollY > 24);
    padaScroll();
    addEventListener("scroll", padaScroll, { passive: true });
    return () => removeEventListener("scroll", padaScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper transition-[box-shadow,padding] duration-200 ${
        mengecil ? "shadow-[0_10px_24px_-22px_rgba(18,32,58,0.8)]" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <a href="#atas" className="flex items-center gap-3 no-underline">
          <span
            aria-hidden
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[3px] bg-white text-[0.8125rem] font-semibold tracking-tight text-[#16294c] shadow-[inset_0_0_0_2px_#16294c]"
          >
            {identitas.inisial}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[1.0625rem] font-semibold text-ink">
              {identitas.nama}
            </span>
            <span className="block font-mono text-label uppercase tracking-[0.16em] text-faint">
              {identitas.peran}
            </span>
          </span>
        </a>

        <nav aria-label="Bagian halaman" className="hidden items-center gap-8 md:flex">
          {menu.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              data-aktif={aktif === m.id}
              className="tautan-garis text-caption font-semibold text-ink no-underline"
            >
              {m.teks}
            </a>
          ))}
          <span className="h-5 w-px bg-line" aria-hidden />
          <SelingTema />
        </nav>

        {/* .btn berada di luar cascade layer, jadi jangan dilawan dengan
            utilitas display Tailwind: pembungkus yang menangani penyembunyian */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setBuka((s) => !s)}
            aria-expanded={buka}
            aria-controls="menu-mob"
            className="btn btn-garis px-3"
          >
            <span className="font-mono text-label uppercase tracking-[0.14em]">
              {buka ? "Tutup" : "Menu"}
            </span>
          </button>
        </div>
      </div>

      {buka && (
        <nav
          id="menu-mob"
          aria-label="Bagian halaman (mobile)"
          className="border-t bg-surface px-6 pb-6 pt-2 md:hidden"
        >
          <ul className="m-0 list-none p-0">
            {menu.map((m) => (
              <li key={m.id} className="border-b border-line last:border-0">
                <a
                  href={`#${m.id}`}
                  onClick={() => setBuka(false)}
                  className="block py-3 text-body font-semibold text-ink no-underline"
                >
                  {m.teks}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <SelingTema />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
