"use client";

import { useEffect, useState } from "react";

type Tema = "terang" | "gelap";

export default function SelingTema() {
  const [tema, setTema] = useState<Tema>("terang");

  useEffect(() => {
    setTema(document.documentElement.classList.contains("dark") ? "gelap" : "terang");
  }, []);

  function ganti() {
    const baru: Tema = tema === "gelap" ? "terang" : "gelap";
    setTema(baru);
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
      className="tautan-garis font-mono text-label tracking-[0.16em] uppercase text-ink"
      aria-label={tema === "gelap" ? "Pakai tampilan terang" : "Pakai tampilan gelap"}
    >
      {tema === "gelap" ? "Terang" : "Gelap"}
    </button>
  );
}
