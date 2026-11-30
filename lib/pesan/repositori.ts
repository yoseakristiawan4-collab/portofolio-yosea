import { randomUUID } from "node:crypto";
import { Pool } from "pg";
import { urlBasisData } from "@/lib/env";
import type { PesanBaru } from "./skema";

export type PesanTersimpan = PesanBaru & { id: string; dibuat: string };

export interface PenyimpanPesan {
  simpan(input: PesanBaru): Promise<PesanTersimpan>;
}

const batasMemori = 200;

class PenyimpanMemori implements PenyimpanPesan {
  private daftar: PesanTersimpan[] = [];

  async simpan(input: PesanBaru): Promise<PesanTersimpan> {
    const pesan: PesanTersimpan = { ...input, id: randomUUID(), dibuat: new Date().toISOString() };
    this.daftar.unshift(pesan);
    this.daftar.length = Math.min(this.daftar.length, batasMemori);
    return pesan;
  }
}

type BarisPesan = { id: string | number; nama: string; email: string; isi: string; dibuat: string };

class PenyimpanPostgres implements PenyimpanPesan {
  private kolam: Pool;

  constructor(url: string) {
    this.kolam = new Pool({ connectionString: url, max: 1, idleTimeoutMillis: 5000 });
  }

  async simpan(input: PesanBaru): Promise<PesanTersimpan> {
    const hasil = await this.kolam.query<BarisPesan>(
      `insert into pesan (nama, email, isi)
       values ($1, $2, $3)
       returning id, nama, email, isi,
         to_char(dibuat at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as dibuat`,
      [input.nama, input.email, input.isi],
    );
    const baris = hasil.rows[0];
    if (!baris) throw new Error("Sisip pesan tidak mengembalikan baris");
    return {
      id: String(baris.id),
      nama: baris.nama,
      email: baris.email,
      isi: baris.isi,
      dibuat: baris.dibuat,
    };
  }
}

export const caraSimpan: "basis data" | "memori" = urlBasisData ? "basis data" : "memori";

export const penyimpan: PenyimpanPesan = urlBasisData
  ? new PenyimpanPostgres(urlBasisData)
  : new PenyimpanMemori();
