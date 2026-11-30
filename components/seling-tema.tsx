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
      className="tautan-garis inline-flex min-h-11 cursor-pointer items-center font-mono text-label text-ink"
      aria-label={tema === "gelap" ? "Pakai tampilan terang" : "Pakai tampilan gelap"}
    >
      <span className="tautan-garis">{tema === "gelap" ? "Terang" : "Gelap"}</span>
    </button>
  );
}
