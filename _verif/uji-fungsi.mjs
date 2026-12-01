// Uji fungsi portofolio: tema, menu mobile, tautan aktif, validasi form, gerak.
// Jalankan: node _verif/uji-fungsi.mjs   (server produksi hidup di PORT_APP)
import puppeteer from "puppeteer-core";

const PORT = process.env.PORT_APP ?? "3311";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL_APP = `http://127.0.0.1:${PORT}/`;

let lulus = 0;
let gagal = 0;
const galatHalaman = [];

function cek(nama, kondisi, bukti = "") {
  if (kondisi) {
    lulus++;
    console.log(`  LULUS  ${nama}${bukti ? ` (${bukti})` : ""}`);
  } else {
    gagal++;
    console.log(`  GAGAL  ${nama}${bukti ? ` -> ${bukti}` : ""}`);
  }
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
page.on("pageerror", (e) => galatHalaman.push(String(e.message)));
page.on("console", (m) => m.type() === "error" && galatHalaman.push(m.text()));

// ── 1. tema ────────────────────────────────────────────────────
console.log("[tema]");
await page.setViewport({ width: 1280, height: 900 });
await page.goto(URL_APP, { waitUntil: "load" });

cek(
  "skrip tema jalan di head, sebelum body",
  await page.evaluate(() => {
    const s = [...document.querySelectorAll("head script")].find((x) =>
      x.textContent.includes('localStorage.getItem("tema")'),
    );
    const b = document.querySelector("body");
    return Boolean(s && b && s.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  }),
);

// tanpa pilihan tersimpan: ikut preferensi sistem
await page.evaluate(() => localStorage.removeItem("tema"));
await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
await page.reload({ waitUntil: "load" });
cek("tanpa pilihan + sistem gelap → gelap", await page.evaluate(() => document.documentElement.classList.contains("dark")));

await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
await page.reload({ waitUntil: "load" });
cek("tanpa pilihan + sistem terang → terang", !(await page.evaluate(() => document.documentElement.classList.contains("dark"))));

// pilihan eksplisit menang atas sistem
await page.evaluate(() => localStorage.setItem("tema", "gelap"));
await page.reload({ waitUntil: "load" });
cek("pilihan tersimpan menang atas sistem", await page.evaluate(() => document.documentElement.classList.contains("dark")));

await page.evaluate(() => localStorage.setItem("tema", "terang"));
await page.reload({ waitUntil: "load" });
cek("mulai uji toggel dalam keadaan terang", !(await page.evaluate(() => document.documentElement.classList.contains("dark"))));

await page.click('button[aria-label*="tampilan"]');
cek("klik memasang kelas gelap", await page.evaluate(() => document.documentElement.classList.contains("dark")));
cek("pilihan tersimpan", (await page.evaluate(() => localStorage.getItem("tema"))) === "gelap");
cek("label berubah jadi Terang", (await page.evaluate(() => document.querySelector('button[aria-label*="tampilan"]').textContent.trim())) === "Terang");

await page.reload({ waitUntil: "load" });
cek("gelap bertahan setelah muat ulang", await page.evaluate(() => document.documentElement.classList.contains("dark")));

// tile monogram tidak boleh putih murni di gelap, dan teksnya tetap terbaca
cek(
  "tile monogram tidak putih murni di tema gelap",
  await page.evaluate(() => {
    const s = getComputedStyle(document.querySelector("header .tile-yk"));
    const [r, g, b] = s.backgroundColor.match(/\d+/g).map(Number);
    return !(r >= 250 && g >= 250 && b >= 250);
  }),
  await page.evaluate(() => getComputedStyle(document.querySelector("header .tile-yk")).backgroundColor),
);
cek(
  "teks tile monogram kontras >= 7:1 di tema gelap",
  await page.evaluate(() => {
    const s = getComputedStyle(document.querySelector("header .tile-yk"));
    const rgb = (v) => v.match(/\d+/g).slice(0, 3).map(Number);
    const lum = (c) => {
      const k = c.map((x) => x / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
      return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2];
    };
    const [a, b] = [lum(rgb(s.color)), lum(rgb(s.backgroundColor))].sort((m, n) => n - m);
    return (a + 0.05) / (b + 0.05) >= 7;
  }),
);

// entitas yang tidak dikenali JSX akan tercetak apa adanya
cek(
  "tidak ada entitas HTML yang gagal ter-render",
  await page.evaluate(() => !/[&][a-zA-Z][a-zA-Z0-9]{1,12};/.test(document.body.innerText)),
  await page.evaluate(() => (document.body.innerText.match(/[&][a-zA-Z][a-zA-Z0-9]{1,12};/g) ?? []).slice(0, 3).join(" ")),
);

await page.click('button[aria-label*="tampilan"]');
cek("bisa kembali terang", !(await page.evaluate(() => document.documentElement.classList.contains("dark"))));

// ── 2. hero: bingkai peramban berisi aplikasi asli + indeks karya ──
console.log("[hero]");
cek(
  "ornamen abstrak lama sudah hilang dari DOM",
  await page.evaluate(
    () =>
      document.querySelectorAll(".adegan, .adegan-dalam, .cincin, .kertas, .ubin-inisial").length === 0,
  ),
);
cek("bingkai peramban terpasang", await page.evaluate(() => document.querySelectorAll(".peramban").length === 1));
cek(
  "bar bingkai menampilkan alamat yang benar-benar ada",
  await page.evaluate(() => document.querySelector(".peramban-alamat")?.textContent.trim() === "bk-telsa.vercel.app"),
  await page.evaluate(() => document.querySelector(".peramban-alamat")?.textContent.trim()),
);
cek(
  "tiga titik jendela tanpa makna palsu (aria-hidden)",
  await page.evaluate(() => document.querySelectorAll(".peramban-dot[aria-hidden='true']").length === 3),
);
const jendela = await page.evaluate(() => {
  const b = document.querySelector(".peramban-layar");
  const img = b.querySelector("img");
  const s = getComputedStyle(img);
  const r = b.getBoundingClientRect();
  return {
    w: r.width,
    h: r.height,
    muat: img.complete && img.naturalWidth,
    natural: img.naturalWidth,
    fit: s.objectFit,
    posisi: s.objectPosition,
  };
});
const sumberHero = await fetch(`${URL_APP}/karya/bk-telsa.png`);
const bitHero = new DataView(await sumberHero.arrayBuffer());
cek(
  "sumber tangkapan layar asli 1440x900",
  sumberHero.ok && bitHero.getUint32(16, false) === 1440 && bitHero.getUint32(20, false) === 900,
  `${sumberHero.status} ${bitHero.byteLength} B ${bitHero.getUint32(16, false)}x${bitHero.getUint32(20, false)}`,
);
cek(
  "bingkai selebar isi wadah",
  await page.evaluate(() => {
    const f = document.querySelector(".peramban").getBoundingClientRect();
    const w = document.querySelector(".sampul .wadah");
    const r = w.getBoundingClientRect();
    const gaya = getComputedStyle(w);
    const isi = r.width - parseFloat(gaya.paddingInlineStart) - parseFloat(gaya.paddingInlineEnd);
    return Math.abs(f.width - isi) < 2 && f.right <= innerWidth + 1;
  }),
  await page.evaluate(() => {
    const f = document.querySelector(".peramban").getBoundingClientRect();
    return `${Math.round(f.width)}px vs isi ${Math.round(
      (() => {
        const w = document.querySelector(".sampul .wadah");
        const g = getComputedStyle(w);
        return w.getBoundingClientRect().width - parseFloat(g.paddingInlineStart) - parseFloat(g.paddingInlineEnd);
      })(),
    )}px`;
  }),
);
cek(
  "jendela bingkai mengisi sisa layar pertama, bukan rasio baku",
  jendela.w / jendela.h > 3 && jendela.w / jendela.h < 5,
  `${Math.round(jendela.w)}x${Math.round(jendela.h)} = ${(jendela.w / jendela.h).toFixed(2)}`,
);
cek(
  "gambar dipotong cover dan jendela digeser dari tepi atas",
  jendela.fit === "cover" && !jendela.posisi.endsWith("0%"),
  `${jendela.fit} ${jendela.posisi}`,
);
cek(
  "seluruh bingkai + keterangannya muat di layar pertama 1440x900",
  await page.evaluate(() => {
    const f = document.querySelector(".sampul figure").getBoundingClientRect();
    return f.bottom <= innerHeight && f.top > 0;
  }),
  await page.evaluate(() => {
    const f = document.querySelector(".sampul figure").getBoundingClientRect();
    return `bawah ${Math.round(f.bottom)} dari ${innerHeight}`;
  }),
);
cek(
  "sampul desktop tidak lebih tinggi dari satu layar",
  await page.evaluate(() => {
    const s = document.querySelector(".sampul").getBoundingClientRect();
    const nav = document.querySelector("header").getBoundingClientRect().height;
    return Math.abs(s.height - (innerHeight - nav)) < 2;
  }),
);
cek("skala tampil cukup besar untuk dibaca", jendela.w >= 900, `${Math.round(jendela.w)}px`);
await page.hover(".peramban");
await new Promise((r) => setTimeout(r, 350));
cek(
  "bingkai terangkat saat disentuh kursor",
  await page.evaluate(() => {
    const m = getComputedStyle(document.querySelector(".peramban")).transform.match(/matrix.*\((.+)\)/);
    return m && Math.abs(parseFloat(m[1].split(",")[5]) + 3) < 1;
  }),
  await page.evaluate(() => getComputedStyle(document.querySelector(".peramban")).transform),
);
await page.mouse.move(5, 5);

const indeks = await page.evaluate(() =>
  [...document.querySelectorAll(".indeks-baris")].map((li) => {
    const a = li.querySelector("a");
    return {
      kode: a.querySelector(".indeks-kode").textContent.trim(),
      nama: a.querySelector(".indeks-nama").textContent.trim(),
      meta: a.querySelector(".indeks-meta").textContent.trim(),
      tujuan: a.getAttribute("href"),
      ada: Boolean(document.querySelector(a.getAttribute("href"))),
      garis: getComputedStyle(li).borderTopWidth,
    };
  }),
);
cek("indeks sampul punya tiga baris", indeks.length === 3, `jumlah=${indeks.length}`);
cek(
  "kode indeks 01/02/03 dan nomornya monospace",
  indeks.map((i) => i.kode).join(",") === "01,02,03",
  indeks.map((i) => i.kode).join("/"),
);
cek(
  "tiap baris menunjuk ke baris karya yang benar-benar ada",
  indeks.every((i) => i.ada && /^#karya-\d\d$/.test(i.tujuan)),
  indeks.map((i) => `${i.tujuan}=${i.ada}`).join(" "),
);
cek(
  "baris indeks memuat nama, tahun, dan status",
  indeks.every((i) => i.nama.length > 2 && /\d{4} · \w/.test(i.meta)),
  indeks.map((i) => `${i.nama} | ${i.meta}`).join(" / "),
);
cek(
  "baris indeks dipisah garis solid 1px",
  indeks.every((i) => i.garis === "1px"),
  indeks.map((i) => i.garis).join("/"),
);
// ke atas dulu: kalau tidak, indeks ada di bawah header lengket dan titik kliknya
// jatuh ke header, bukan ke tautan.
await page.evaluate(() => scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 300));
const gulirSebelum = await page.evaluate(() => scrollY);
await page.click('.indeks-baris:nth-child(2) a');
await new Promise((r) => setTimeout(r, 600));
cek(
  "klik indeks kedua mengubah alamat halaman jadi #karya-02",
  (await page.evaluate(() => location.hash)) === "#karya-02",
  await page.evaluate(() => location.hash),
);
cek(
  "klik indeks kedua menggulir baris karya 02 ke dalam layar",
  await page.evaluate(() => {
    const t = document.getElementById("karya-02");
    if (!t) return false;
    const b = t.getBoundingClientRect();
    return b.top >= 0 && b.top < innerHeight;
  }),
  `gulir ${gulirSebelum} → ${await page.evaluate(() => Math.round(scrollY))}`,
);
await page.evaluate(() => scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 300));
cek(
  "keterangan bingkai menyebut basis datanya",
  await page.evaluate(() => (document.querySelector(".sampul figcaption")?.textContent ?? "").includes("Supabase")),
  await page.evaluate(() => document.querySelector(".sampul figcaption")?.textContent.trim().slice(0, 60)),
);

// ── 3. tanpa trik gulir ────────────────────────────────────────
console.log("[gulir]");
cek(
  "tidak ada reveal saat gulir",
  await page.evaluate(() => document.querySelectorAll(".naik").length === 0),
);
cek(
  "semua bagian sudah terlihat sejak awal",
  await page.evaluate(() =>
    [...document.querySelectorAll("main section, main section *")].every(
      (e) => getComputedStyle(e).opacity === "1",
    ),
  ),
);
cek(
  "gulir bawaan peramban (tanpa smooth scroll)",
  await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === "auto"),
  await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
);

// ── 4. header tetap, tanpa scroll-spy ─────────────────────────
console.log("[header]");
cek(
  "tidak ada penanda bagian aktif",
  await page.evaluate(() => document.querySelectorAll("[data-aktif]").length === 0),
);
const tinggiAwal = await page.evaluate(() => document.querySelector("header").getBoundingClientRect().height);
await page.evaluate(() => document.getElementById("karya").scrollIntoView());
await new Promise((r) => setTimeout(r, 400));
const tinggiSesudah = await page.evaluate(() => document.querySelector("header").getBoundingClientRect().height);
cek(
  "tinggi header tidak berubah saat digulir",
  Math.abs(tinggiSesudah - tinggiAwal) < 1,
  `${tinggiAwal}→${tinggiSesudah}`,
);
cek(
  "judul bagian tidak tertutup header",
  await page.evaluate(() => {
    const h = document.querySelector("header").getBoundingClientRect().height;
    const s = document.getElementById("karya").getBoundingClientRect();
    return s.top >= h - 2;
  }),
);

// ── 5. menu mobile ─────────────────────────────────────────────
console.log("[menu mobile]");
const tombolMenu = 'button[aria-controls="menu-mob"]';
cek(
  "tombol menu tersembunyi di desktop",
  await page.evaluate((s) => {
    const b = document.querySelector(s);
    return b && b.getBoundingClientRect().width === 0;
  }, tombolMenu),
);
await page.setViewport({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 200));
cek("tombol menu terlihat di 390px", await page.evaluate((s) => {
  const b = document.querySelector(s);
  return b && b.getBoundingClientRect().width > 0;
}, tombolMenu));
cek(
  "sampul muat di satu layar 390x844",
  await page.evaluate(() => {
    const nav = document.querySelector("header").getBoundingClientRect().height;
    const s = document.querySelector(".sampul").getBoundingClientRect().height;
    return s <= innerHeight - nav + 1;
  }),
  await page.evaluate(() => {
    const nav = Math.round(document.querySelector("header").getBoundingClientRect().height);
    return `${Math.round(document.querySelector(".sampul").getBoundingClientRect().height)} dari ${innerHeight - nav}`;
  }),
);
cek(
  "bingkai tangkapan layar disembunyikan di ponsel",
  await page.evaluate(() => {
    const f = document.querySelector(".sampul figure");
    return f === null || f.getBoundingClientRect().height === 0;
  }),
);
cek("menu tertutup semula", (await page.$("#menu-mob")) === null);
await page.click('button[aria-controls="menu-mob"]');
cek(
  "menu terbuka berisi 4 tautan",
  (await page.evaluate(() => document.querySelectorAll("#menu-mob a").length)) === 4,
);
await page.click('#menu-mob a[href="#kontak"]');
await new Promise((r) => setTimeout(r, 600));
cek("menu menutup sendiri setelah pilih", (await page.$("#menu-mob")) === null);
cek("halaman berpindah ke kontak", (await page.evaluate(() => location.hash)) === "#kontak");

// ── 6. form kontak ─────────────────────────────────────────────
console.log("[form kontak]");
await page.setViewport({ width: 1280, height: 900 });
await page.goto(`${URL_APP}#kontak`, { waitUntil: "load" });
await page.evaluate(() => document.getElementById("kontak").scrollIntoView());
await new Promise((r) => setTimeout(r, 300));

const gayaDiam = await page.evaluate(() => {
  const el = document.querySelector("form .bidang");
  const s = getComputedStyle(el);
  return { garis: s.borderTopColor, tinggi: Math.round(el.getBoundingClientRect().height) };
});
await page.click('button[type="submit"]');
cek(
  "kosong ditolak dengan 3 pesan",
  (await page.evaluate(() => document.querySelectorAll("form [role=alert]").length)) === 3,
);
// garis galat bertransisi 140ms; diukur sebelum rampung akan terbaca sebagai garis diam
await new Promise((r) => setTimeout(r, 300));
const gayaGalat = await page.evaluate(() =>
  [...document.querySelectorAll("form .bidang")].map((e) => {
    const s = getComputedStyle(e);
    return {
      invalid: e.getAttribute("aria-invalid"),
      garis: s.borderTopColor,
      tinggi: Math.round(e.getBoundingClientRect().height),
    };
  }),
);
cek(
  "primitif .bidang: dua input 44px, textarea 112px",
  gayaGalat.length === 3 &&
    gayaGalat[0].tinggi === 44 &&
    gayaGalat[1].tinggi === 44 &&
    gayaGalat[2].tinggi === 112,
  gayaGalat.map((g) => g.tinggi).join("/"),
);
cek(
  "bidang yang galat digaris lebih tegas daripada keadaan diam",
  gayaGalat.every((g) => g.invalid === "true" && g.garis !== gayaDiam.garis),
  `${gayaDiam.garis} -> ${gayaGalat[0].garis}`,
);
cek("tidak ada tautan mailto saat belum valid", (await page.$('form [data-uji="tautan-email"]')) === null);

const bidang = await page.$$("form input, form textarea");
await bidang[0].type("Yosea Kristiawan");
await bidang[1].type("bukan-email");
await bidang[2].type("Halo, saya ingin bertanya soal proyek web sekolah.");
await page.click('button[type="submit"]');
cek("email salah masih ditolak", (await page.$('form [data-uji="tautan-email"]')) === null);

await bidang[1].click({ clickCount: 3 });
await bidang[1].type("yoseakristiawan@gmail.com");
await page.click('button[type="submit"]');
await page
  .waitForSelector('form [data-uji="tautan-email"]', { timeout: 4000 })
  .catch(() => {});
const href = await page.evaluate(() => document.querySelector('form [data-uji="tautan-email"]')?.href ?? "");
cek("valid → tautan mailto muncul", href.startsWith("mailto:yoseakristiawan@gmail.com"), href.slice(0, 64));
cek("subject terisi", decodeURIComponent(href).includes("Pesan portofolio dari Yosea Kristiawan"));
cek("isi pesan ikut terbawa", decodeURIComponent(href).includes("proyek web sekolah"));
cek(
  "status form berubah jadi sukses",
  (await page.evaluate(() => document.querySelector('form [data-uji="status"]')?.textContent ?? "")).includes(
    "tercatat di server",
  ),
);

// ── 7. hormati prefers-reduced-motion ──────────────────────────
console.log("[reduced motion]");
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.goto(URL_APP, { waitUntil: "load" });
cek(
  "angkat bingkai dan indeks tidak beranimasi saat gerak dikurangi",
  await page.evaluate(() =>
    [".peramban", ".indeks-tautan"].every(
      (s) => getComputedStyle(document.querySelector(s)).transitionDuration === "0s",
    ),
  ),
);
cek(
  "kartu tidak punya transisi saat gerak dikurangi",
  await page.evaluate(() => {
    const k = document.querySelector(".kartu");
    return getComputedStyle(k).transitionDuration === "0s";
  }),
  await page.evaluate(() => getComputedStyle(document.querySelector(".kartu")).transitionDuration),
);

// ── 8. indeks karya: garis pemisah, bingkai rata, bukti terukur ──
console.log("[indeks karya]");
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
await page.goto(URL_APP, { waitUntil: "load" });
await page.evaluate(() => document.getElementById("karya").scrollIntoView());

const baris = await page.$$(".baris-karya");
cek("tiga baris karya terrender", baris.length === 3, `dapat ${baris.length}`);

const gayaBaris = await page.evaluate(() => {
  const s = getComputedStyle(document.querySelector(".baris-karya"));
  return { atas: s.borderTopWidth, gaya: s.borderTopStyle, blok: s.paddingBlockStart };
});
cek("tiap baris dipisah garis 1px solid", gayaBaris.atas === "1px" && gayaBaris.gaya === "solid", JSON.stringify(gayaBaris));
cek("ritme vertikal baris 36px atau 48px", ["36px", "48px"].includes(gayaBaris.blok), gayaBaris.blok);

const bingkaiDiam = await page.evaluate(() => {
  const s = getComputedStyle(document.querySelector(".bingkai-karya"));
  const i = getComputedStyle(document.querySelector(".bingkai-karya img"));
  return { bayangan: s.boxShadow, putar: i.transform, kotak: s.transform };
});
cek(
  "bayangan bingkai saat diam hanya garis solid",
  /^rgba?\([\d.,\s]+\)\s+0px 0px 0px 1px$/.test(bingkaiDiam.bayangan),
  bingkaiDiam.bayangan,
);
cek(
  "tangkapan layar ditampilkan lurus, tidak diputar",
  bingkaiDiam.putar === "none" && bingkaiDiam.kotak === "none",
  `img=${bingkaiDiam.putar} kotak=${bingkaiDiam.kotak}`,
);

const gambar = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll(".bingkai-karya img")];
  return imgs.map((i) => {
    const r = i.getBoundingClientRect();
    return { alt: i.alt, lebar: r.width, tinggi: r.height, asli: i.naturalWidth, lazy: i.loading };
  });
});
cek("dua tangkapan layar terpasang", gambar.length === 2, JSON.stringify(gambar.map((g) => g.asli)));
cek("semua gambar punya alt yang menjelaskan", gambar.every((g) => g.alt.length > 20), gambar[0]?.alt);
cek("gambar dimuat malas", gambar.every((g) => g.lazy === "lazy"), gambar[0]?.lazy);
cek(
  "rasio bingkai 16/10",
  gambar.every((g) => Math.abs(g.lebar / g.tinggi - 1.6) < 0.06),
  gambar.map((g) => (g.lebar / g.tinggi).toFixed(3)).join(", "),
);
cek(
  "lebar gambar tidak meluap dari kolomnya",
  await page.evaluate(() => {
    const img = document.querySelector(".bingkai-karya img");
    return img.getBoundingClientRect().right <= document.documentElement.clientWidth;
  }),
);

await baris[0].hover();
await new Promise((r) => setTimeout(r, 320));
cek(
  "bingkai naik 2px saat baris disentuh kursor, gambarnya tetap lurus",
  await page.evaluate(() => {
    const m = getComputedStyle(document.querySelector(".bingkai-karya")).transform.match(
      /matrix\(([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+)\)/,
    );
    const img = getComputedStyle(document.querySelector(".bingkai-karya img")).transform;
    return (
      Boolean(m) &&
      Math.abs(parseFloat(m[6]) - -2) < 0.8 &&
      Math.abs(parseFloat(m[1]) - 1) < 0.01 &&
      (img === "none" || img.startsWith("matrix(1, 0, 0, 1"))
    );
  }),
  await page.evaluate(() => getComputedStyle(document.querySelector(".bingkai-karya")).transform),
);

const angkaBukti = await page.evaluate(() => {
  const dd = document.querySelector(".baris-karya dd");
  const s = getComputedStyle(dd);
  return { ukuran: parseFloat(s.fontSize), keluarga: s.fontFamily, rata: s.fontVariantNumeric };
});
cek(
  "angka bukti monospace, seukuran teks menonjol bukan judul",
  /mono/i.test(angkaBukti.keluarga) && angkaBukti.ukuran >= 20 && angkaBukti.ukuran <= 24,
  `${angkaBukti.ukuran}px ${angkaBukti.keluarga.split(",")[0]}`,
);
cek("angka bukti memakai tabular-nums", angkaBukti.rata === "tabular-nums", angkaBukti.rata);

// ── 9. keahlian: taraf jadi bar segmen, bukan kata yang diulang ──
console.log("[keahlian meter]");
await page.evaluate(() => document.getElementById("keahlian").scrollIntoView());
const meter = await page.evaluate(() =>
  [...document.querySelectorAll(".meter")].map((m) => ({
    label: m.getAttribute("aria-label"),
    peran: m.getAttribute("role"),
    segmen: m.querySelectorAll("i").length,
    terisi: m.querySelectorAll("i.terisi").length,
  })),
);
cek("satu bar taraf per keahlian", meter.length === 12, `dapat ${meter.length}`);
cek(
  "tiap bar punya tiga segmen dan label yang bisa dibaca alat bantu",
  meter.every((m) => m.segmen === 3 && m.peran === "img" && m.label.length > 4),
  JSON.stringify(meter[0]),
);
cek(
  "jumlah segmen terisi berbeda menurut taraf (3/2/1)",
  new Set(meter.map((m) => m.terisi)).size === 3,
  [...new Set(meter.map((m) => m.terisi))].sort().join("/"),
);
cek(
  "kata taraf tidak ditulis ulang di teks yang terlihat",
  await page.evaluate(
    () =>
      !/Dipakai tiap hari|Sering|Pernah/.test(
        document.getElementById("keahlian").innerText.replace(/\s+/g, " "),
      ),
  ),
);

// ── 10. kontrak API pesan ──────────────────────────────────────
// Kunci x-forwarded-for dibuat acak tiap jalan supaya jendela batas 15 menit dari
// suite sebelumnya tidak membuat periksa ini gagal.
console.log("[api pesan]");
const ENDPOIN = `http://127.0.0.1:${PORT}/api/pesan`;
const oktafAcak = 100 + Math.floor(Math.random() * 900);
const kunci = (nomor) => `203.0.${oktafAcak}.${nomor}`;

async function pos(badan, kunci) {
  const respons = await fetch(ENDPOIN, {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": kunci },
    body: JSON.stringify(badan),
  });
  return { status: respons.status, body: await respons.json() };
}

const baik = await pos(
  { nama: "  Yosea   Kristiawan ", email: "Yosea@Gmail.COM", isi: "Uji kontrak api portofolio." },
  kunci(1),
);
cek("valid → 201", baik.status === 201, JSON.stringify(baik.body).slice(0, 70));
cek(
  "sukses memakai pembungkus { success, data }",
  baik.body.success === true && typeof baik.body.data?.id === "string",
);
cek(
  "input dibersihkan di server (spasi rata, email huruf kecil)",
  baik.body.data?.nama === "Yosea Kristiawan" && baik.body.data?.email === "yosea@gmail.com",
  JSON.stringify(baik.body.data ?? {}),
);

const jelek = await pos({ nama: "Y", email: "bukan-email", isi: "pendek" }, kunci(2));
cek("invalid → 422", jelek.status === 422, JSON.stringify(jelek.body).slice(0, 90));
cek(
  "galat memakai pembungkus { success:false, error:{ code, message, details } }",
  jelek.body.success === false &&
    jelek.body.error?.code === "VALIDASI_GAGAL" &&
    Array.isArray(jelek.body.error?.details) &&
    jelek.body.error.details.length >= 2,
);
cek(
  "tidak ada tumpukan galat internal yang bocor",
  !JSON.stringify(jelek.body).includes("at Object.") && !JSON.stringify(jelek.body).includes("node_modules"),
);

const umpan = await pos(
  { nama: "Bot", email: "bot@surel.com", isi: "Pesan otomatis dari skrip.", situs: "http://spam.example" },
  kunci(3),
);
cek("umpan bot → 400 DITOLAK", umpan.status === 400 && umpan.body.error?.code === "DITOLAK");

const bukanJson = await fetch(ENDPOIN, {
  method: "POST",
  headers: { "content-type": "text/plain", "x-forwarded-for": kunci(4) },
  body: "halo",
});
cek("body bukan JSON → 400", bukanJson.status === 400, String(bukanJson.status));

const metodeSalah = await fetch(ENDPOIN, { method: "DELETE", headers: { "x-forwarded-for": kunci(5) } });
cek("metode tidak didukung → 405", metodeSalah.status === 405, String(metodeSalah.status));

let statusLaju = 0;
let attempts = 0;
while (attempts < 8 && statusLaju !== 429) {
  const hasil = await pos(
    { nama: "Banjir", email: "banjir@surel.com", isi: "Uji batas laju berulang." },
    kunci(9),
  );
  statusLaju = hasil.status;
  attempts++;
}
cek(`batas laju → 429 setelah ${attempts} permintaan`, statusLaju === 429, String(statusLaju));

// ── 10. tidak ada galat runtime ────────────────────────────────
console.log("[konsol]");
cek("nol galat peramban", galatHalaman.length === 0, galatHalaman.slice(0, 2).join(" | "));

await browser.close();
console.log(`\nHASIL: ${lulus} lulus · ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
