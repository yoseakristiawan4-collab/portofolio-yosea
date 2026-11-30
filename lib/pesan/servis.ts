import { type ZodError } from "zod";
import { GalatApi } from "./galat";
import { periksaBatas } from "./batas";
import { penyimpan, type PesanTersimpan } from "./repositori";
import { skemaPesan } from "./skema";

const pesanBidang: Record<string, string> = {
  nama: "Nama minimal dua huruf dan tidak lebih dari 60 huruf.",
  email: "Format email belum benar.",
  isi: "Pesan minimal 12 huruf dan tidak lebih dari 2000 huruf.",
};

function rincian(error: ZodError) {
  return error.issues.map((issue) => {
    const bidang = issue.path.map(String).join(".");
    return {
      bidang,
      pesan: bidang ? (pesanBidang[bidang] ?? issue.message) : "Isi permintaan tidak sesuai bentuk.",
    };
  });
}

export async function terimaPesan(body: unknown, kunciIp: string): Promise<PesanTersimpan> {
  periksaBatas(kunciIp);

  const hasil = skemaPesan.safeParse(body);
  if (!hasil.success) {
    throw new GalatApi("VALIDASI_GAGAL", "Ada isian yang belum benar.", 422, rincian(hasil.error));
  }

  if (hasil.data.situs) {
    throw new GalatApi("DITOLAK", "Pesan tidak diterima.", 400);
  }

  return penyimpan.simpan({ nama: hasil.data.nama, email: hasil.data.email, isi: hasil.data.isi });
}
