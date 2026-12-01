// Uji lapisan penyimpan pesan melawan Postgres SUNGGUHAN (sementara, dev-only).
// Jalankan: node _verif/uji-basis-data.mjs
// Kluster embedded-postgres hidup di direktori temp, db/001-pesan.sql diterapkan,
// lalu `next start` dijalankan dengan DATABASE_URL supaya driver pg yang bekerja.
// Baris uji dihapus lagi di akhir; tidak ada data yang tertinggal.
import EmbeddedPostgres from "embedded-postgres";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";

const PORT_APP = process.env.PORT_APP ?? "3312";
const PORT_PG = Number(process.env.PORT_PG ?? "54333");
const URL_PG = `postgresql://postgres:postgres@127.0.0.1:${PORT_PG}/postgres`;
const BIN_NEXT = join("node_modules", "next", "dist", "bin", "next");

let lulus = 0;
let gagal = 0;
function cek(nama, kondisi, bukti = "") {
  if (kondisi) {
    lulus++;
    console.log(`  LULUS  ${nama}${bukti ? ` (${bukti})` : ""}`);
  } else {
    gagal++;
    console.log(`  GAGAL  ${nama}${bukti ? ` -> ${bukti}` : ""}`);
  }
}

const ipAcak = () => `203.0.${1 + Math.floor(Math.random() * 253)}.${1 + Math.floor(Math.random() * 253)}`;

async function kirim(body) {
  const respons = await fetch(`http://127.0.0.1:${PORT_APP}/api/pesan`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ipAcak() },
    body: JSON.stringify(body),
  });
  return { status: respons.status, hasil: await respons.json() };
}

const dirData = mkdtempSync(join(tmpdir(), "pg-uji-"));
const kluster = new EmbeddedPostgres({
  databaseDir: dirData,
  port: PORT_PG,
  user: "postgres",
  password: "postgres",
  persistent: false,
  onLog: () => {},
  onError: (m) => console.log("PG-ERR:", String(m)),
});

let server;
try {
  console.log("[kluster postgres sementara]");
  await kluster.initialise();
  await kluster.start();
  const klien = kluster.getPgClient("postgres");
  await klien.connect();
  await klien.query(readFileSync("db/001-pesan.sql", "utf8"));
  cek("kluster hidup dan db/001-pesan.sql diterapkan tanpa galat", true);

  const kolom = await klien.query(
    `select column_name, data_type, is_nullable
     from information_schema.columns
     where table_name = 'pesan'
     order by ordinal_position`,
  );
  const petaKolom = Object.fromEntries(kolom.rows.map((r) => [r.column_name, `${r.data_type}/${r.is_nullable}`]));
  cek(
    "skema tabel pesan sesuai migrasi",
    petaKolom.id === "bigint/NO" &&
      petaKolom.nama === "text/NO" &&
      petaKolom.email === "text/NO" &&
      petaKolom.isi === "text/NO" &&
      petaKolom.dibuat === "timestamp with time zone/NO",
    JSON.stringify(petaKolom),
  );

  const indeks = await klien.query(`select indexname from pg_indexes where tablename = 'pesan'`);
  const namaIndeks = indeks.rows.map((r) => r.indexname);
  cek(
    "index urutan baca dan saring email benar-benar terbentuk",
    namaIndeks.includes("pesan_dibuat_idx") && namaIndeks.includes("pesan_email_idx"),
    namaIndeks.join(", "),
  );

  console.log("[server next dengan DATABASE_URL]");
  server = spawn(process.execPath, [BIN_NEXT, "start", "-p", PORT_APP], {
    env: { ...process.env, DATABASE_URL: URL_PG },
    stdio: "ignore",
  });
  let siap = false;
  for (let i = 0; i < 40 && !siap; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    siap = await fetch(`http://127.0.0.1:${PORT_APP}/`)
      .then((r) => r.status === 200)
      .catch(() => false);
  }
  cek("server produksi hidup memakai DATABASE_URL", siap);

  console.log("[pesan menembus driver pg]");
  const jumlahAwal = Number((await klien.query(`select count(*)::int as n from pesan`)).rows[0].n);

  const sah = await kirim({
    nama: "  Uji Basis Data  ",
    email: "UJI@Contoh.COM",
    isi: "Pesan uji integrasi driver Postgres, akan dihapus lagi oleh suite.",
    situs: "",
  });
  cek("POST sah → 201 lewat driver pg", sah.status === 201 && sah.hasil.success === true, `status ${sah.status}`);

  const idBaris = sah.hasil.data?.id;
  const baris = await klien.query(
    `select nama, email, isi, dibuat, pg_typeof(dibuat)::text as tipe
     from pesan where id = $1`,
    [idBaris],
  );
  const b = baris.rows[0];
  cek(
    "baris benar-benar ada di Postgres, bukan di memori",
    Boolean(b) && b.nama === "Uji Basis Data" && b.email === "uji@contoh.com",
    b ? `${b.nama} | ${b.email}` : "baris tidak ditemukan",
  );
  cek(
    "kolom dibuat bertipe timestamptz dan terisi waktu server",
    Boolean(b) && b.tipe === "timestamp with time zone" && Math.abs(Date.now() - Date.parse(b.dibuat)) < 5 * 60_000,
    b ? `${b.tipe} ${b.dibuat}` : "",
  );

  const setelahSah = Number((await klien.query(`select count(*)::int as n from pesan`)).rows[0].n);
  cek("jumlah baris bertambah tepat satu", setelahSah === jumlahAwal + 1, `${jumlahAwal} → ${setelahSah}`);

  const galat = await kirim({ nama: "x", email: "bukan", isi: "pendek", situs: "" });
  const setelahGalat = Number((await klien.query(`select count(*)::int as n from pesan`)).rows[0].n);
  cek("POST tak sah → 422 dan tidak menulis baris", galat.status === 422 && setelahGalat === setelahSah, `status ${galat.status}`);

  const bot = await kirim({ nama: "Uji Basis Data", email: "uji@contoh.com", isi: "pesan bot yang cukup panjang", situs: "bot" });
  const setelahBot = Number((await klien.query(`select count(*)::int as n from pesan`)).rows[0].n);
  cek("umpan bot → 400 dan tidak menulis baris", bot.status === 400 && setelahBot === setelahSah, `status ${bot.status}`);

  const hapus = await klien.query(`delete from pesan where id = $1`, [idBaris]);
  cek("fixture uji dibersihkan lagi", hapus.rowCount === 1, `${hapus.rowCount} baris dihapus`);

  await klien.end();
} catch (e) {
  gagal++;
  console.log("  GAGAL  suite berhenti karena lemparan:", e instanceof Error ? e.message : String(e));
} finally {
  server?.kill();
  await kluster.stop().catch(() => {});
  rmSync(dirData, { recursive: true, force: true });
}

console.log(`\nHASIL: ${lulus} lulus · ${gagal} gagal`);
// process.exit() memotong exit-hook embedded-postgres; biar proses berakhir wajar
process.exitCode = gagal ? 1 : 0;
