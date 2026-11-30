"use client";

import { useState } from "react";
import SelingTema from "./seling-tema";
import { identitas } from "@/lib/konten";

const menu = [
  { id: "karya", teks: "Karya" },
  { id: "keahlian", teks: "Keahlian" },
  { id: "perjalanan", teks: "Perjalanan" },
  { id: "kontak", teks: "Kontak" },
];

export default function Kepala() {
  const [buka, setBuka] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-[var(--nav-tinggi)] bg-paper shadow-[0_1px_0_var(--line)]">
      <div className="wadah flex h-full items-center justify-between gap-6">
        <a href="#atas" className="flex items-center gap-3 no-underline">
          <span
            aria-hidden
            className="tile-yk h-9 w-9 shrink-0 text-label font-medium tracking-tight"
          >
            {identitas.inisial}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[1.0625rem] font-medium text-ink">
              {identitas.nama}
            </span>
            <span className="block text-label text-faint">{identitas.peran}</span>
          </span>
        </a>

        <nav aria-label="Bagian halaman" className="hidden items-center gap-8 md:flex">
          {menu.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="tautan-garis text-caption font-medium text-ink"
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
            className="btn btn-garis !min-h-11 px-3"
          >
            <span className="text-label">{buka ? "Tutup" : "Menu"}</span>
          </button>
        </div>
      </div>

      {buka && (
        <nav
          id="menu-mob"
          aria-label="Bagian halaman (mobile)"
          className="absolute inset-x-0 top-full bg-paper py-6 shadow-[0_1px_0_var(--line)] md:hidden"
        >
          <ul className="wadah m-0 list-none p-0">
            {menu.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  onClick={() => setBuka(false)}
                  className="block py-3 text-body font-medium text-ink no-underline"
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
