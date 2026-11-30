import { GalatApi } from "./galat";

const jendelaMs = 15 * 60 * 1000;
const batasPerJendela = 5;
// Hitungan hidup di proses: tiap instans serverless punya sendiri, jadi batas nyata butuh store bersama.
const percobaan = new Map<string, number[]>();

export function periksaBatas(kunciIp: string) {
  const sekarang = Date.now();
  const masihSegar = (percobaan.get(kunciIp) ?? []).filter(
    (waktu) => sekarang - waktu < jendelaMs,
  );
  if (masihSegar.length >= batasPerJendela) {
    percobaan.set(kunciIp, masihSegar);
    throw new GalatApi(
      "TERLALU_SERING",
      "Terlalu banyak pesan dari alamat ini. Coba lagi beberapa menit lagi.",
      429,
      { batas: batasPerJendela, jendelaMenit: jendelaMs / 60000 },
    );
  }
  masihSegar.push(sekarang);
  percobaan.set(kunciIp, masihSegar);
}
