import { z } from "zod";

function tanpaKontrol(nilai: string, bolehBaris: boolean): string {
  let keluaran = "";
  for (const karakter of nilai) {
    const kode = karakter.codePointAt(0) ?? 0;
    if (kode === 10 && bolehBaris) {
      keluaran += karakter;
    } else if (kode < 32 || kode === 127) {
      keluaran += " ";
    } else {
      keluaran += karakter;
    }
  }
  return keluaran;
}

function rapikan(nilai: string, bolehBaris: boolean): string {
  const bersih = tanpaKontrol(nilai, bolehBaris);
  const ringkas = bolehBaris ? bersih.replace(/ {2,}/g, " ") : bersih.replace(/\s+/g, " ");
  return ringkas.trim();
}

function teks(panjangMin: number, panjangMaks: number, bolehBaris: boolean) {
  return z
    .string()
    .transform((nilai) => rapikan(nilai, bolehBaris))
    .pipe(z.string().min(panjangMin).max(panjangMaks));
}

export const skemaPesan = z.object({
  nama: teks(2, 60, false),
  email: z
    .string()
    .transform((nilai) => rapikan(nilai, false).toLowerCase())
    .pipe(z.email().max(120)),
  isi: teks(12, 2000, true),
  situs: z.string().max(2000).optional(),
});

export type PesanBaru = { nama: string; email: string; isi: string };
