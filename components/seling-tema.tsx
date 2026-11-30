"use client";

import { useSyncExternalStore } from "react";

type Tema = "terang" | "gelap";

const ambil = (): Tema =>
  document.documentElement.classList.contains("dark") ? "gelap" : "terang";

// Skrip anti-kedip di <head> boleh mengubah kelas .dark sebelum React sempat
// memasang pendengar, jadi sumber kebenarannya adalah atribut kelas itu sendiri.
const dengar = (ubah: () => void) => {
  const pengamat = new MutationObserver(ubah);
  pengamat.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => pengamat.disconnect();
};

export default function SelingTema() {
  const tema = useSyncExternalStore(dengar, ambil, () => "terang" as Tema);

  function ganti() {
    const baru: Tema = tema === "gelap" ? "terang" : "gelap";
    document.documentElement.classList.toggle("dark", baru === "gelap");
    try {
      localStorage.setItem("tema", baru);
    } catch {
      /* penyimpanan tertutup, abaikan */
    }
  }

  return (
    <button
      type="button"
      onClick={ganti}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[2px] px-3 font-mono text-label text-ink shadow-[inset_0_0_0_1px_var(--line-kuat)] transition-colors duration-200 hover:bg-tint"
      aria-label={tema === "gelap" ? "Pakai tampilan terang" : "Pakai tampilan gelap"}
    >
      {/* titik menunjukkan tema yang aktif, jadi labelnya tidak perlu dua kata */}
      <span
        aria-hidden
        className={`h-2.5 w-2.5 rounded-full ${
          tema === "gelap"
            ? "bg-navy-soft shadow-[inset_0_0_0_1px_var(--line-kuat)]"
            : "bg-navy shadow-[inset_0_0_0_1px_var(--line-kuat)]"
        }`}
      />
      {tema === "gelap" ? "Terang" : "Gelap"}
    </button>
  );
}
