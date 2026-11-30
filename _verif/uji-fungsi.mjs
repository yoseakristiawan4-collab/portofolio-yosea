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

// ── 2. cincin hero ─────────────────────────────────────────────
console.log("[hero 3D]");
// bekukan pose supaya geometri terukur, bukan sasaran yang sedang bergerak
await page.evaluate(() => {
  document.querySelector(".adegan-dalam").style.animation = "none";
});
const diam = await page.evaluate(() =>
  [...document.querySelectorAll(".cincin")].map((e) => {
    const b = e.getBoundingClientRect();
    return { cx: b.left + b.width / 2, cy: b.top + b.height / 2, w: b.width };
  }),
);
cek("tiga cincin terpasang", diam.length === 3, `jumlah=${diam.length}`);

// Lingkar sepusat yang dimiringkan wajar punya pusat kotak pembatas berbeda
// (pemendekan perspektif tidak merata). Yang membuktikan "tidak bertabrakan":
// pusat layout sama, bidang transform sama, dan celah tepi lebih besar dari geseran.
const geometric = await page.evaluate(() => {
  const el = [...document.querySelectorAll(".cincin")];
  const kotak = el.map((e) => {
    const b = e.getBoundingClientRect();
    return {
      lx: e.offsetLeft + e.offsetWidth / 2,
      ly: e.offsetTop + e.offsetHeight / 2,
      cx: b.left + b.width / 2,
      cy: b.top + b.height / 2,
      w: b.width,
      h: b.height,
      tf: getComputedStyle(e).transform,
    };
  });
  return kotak;
});
cek(
  "pusat layout ketiga cincin sama",
  geometric.every((c) => Math.abs(c.lx - geometric[0].lx) < 1 && Math.abs(c.ly - geometric[0].ly) < 1),
  `dx=${Math.max(...geometric.map((c) => Math.abs(c.lx - geometric[0].lx))).toFixed(2)} dy=${Math.max(...geometric.map((c) => Math.abs(c.ly - geometric[0].ly))).toFixed(2)}`,
);
cek(
  "semua cincin memakai bidang transform yang sama (coplanar)",
  new Set(geometric.map((c) => c.tf)).size === 1,
  `${new Set(geometric.map((c) => c.tf)).size} varian`,
);
cek(
  "proyeksi simetris horizontal, origin perspektif pusat",
  diam.every((c) => Math.abs(c.cx - diam[0].cx) < 2),
  `dx=${Math.max(...diam.map((c) => Math.abs(c.cx - diam[0].cx))).toFixed(2)}`,
);
const geser = Math.max(
  Math.abs(geometric[0].cy - geometric[1].cy),
  Math.abs(geometric[1].cy - geometric[2].cy),
);
cek(
  "celah tepi lebih besar dari geseran proyeksi",
  (geometric[0].h - geometric[1].h) / 2 - geser > 8 &&
    (geometric[1].h - geometric[2].h) / 2 - geser > 8,
  `celah=${((geometric[0].h - geometric[1].h) / 2).toFixed(0)}/${((geometric[1].h - geometric[2].h) / 2).toFixed(0)} geser=${geser.toFixed(1)}`,
);
cek(
  "garis tengah berbeda bertingkat",
  diam[0].w > diam[1].w + 20 && diam[1].w > diam[2].w + 20,
  `${diam.map((c) => Math.round(c.w)).join("/")}`,
);
cek(
  "celah antar cincin lebih besar dari geseran proyeksi",
  (diam[0].w - diam[1].w) / 2 > 40 && (diam[1].w - diam[2].w) / 2 > 40,
  `celah=${((diam[0].w - diam[1].w) / 2).toFixed(0)}/${((diam[1].w - diam[2].w) / 2).toFixed(0)}`,
);
cek(
  "garis cincin 2px, bukan hairline",
  await page.evaluate(() => getComputedStyle(document.querySelector(".cincin-1")).borderTopWidth === "2px"),
);
await page.evaluate(() => {
  document.querySelector(".adegan-dalam").style.animation = "";
});
cek("animasi float berjalan", await page.evaluate(() => getComputedStyle(document.querySelector(".adegan-dalam")).animationName === "melayang"));

const piringanDiam = await page.evaluate(
  () => getComputedStyle(document.querySelector(".adegan-dalam"), "::before").backgroundColor,
);
cek("piringan hover tidak terlihat saat diam", piringanDiam === "rgba(0, 0, 0, 0)", piringanDiam);
await page.hover(".adegan");
await new Promise((r) => setTimeout(r, 400));
cek(
  "piringan muncul saat kursor di atas adegan",
  await page.evaluate(
    () => getComputedStyle(document.querySelector(".adegan-dalam"), "::before").backgroundColor !== "rgba(0, 0, 0, 0)",
  ),
  await page.evaluate(
    () => getComputedStyle(document.querySelector(".adegan-dalam"), "::before").backgroundColor,
  ),
);
await page.mouse.move(5, 5);

// ── 3. tanpa trik gulir ────────────────────────────────────────
console.log("[gulir]");
cek(
  "tidak ada reveal saat gulir",
  await page.evaluate(() => document.querySelectorAll(".naik").length === 0),
);
cek(
  "semua bagian sudah terlihat sejak awal",
  await page.evaluate(() =>
    [...document.querySelectorAll("main section, main section *")]
      .filter((e) => !e.closest(".adegan"))
      .every((e) => getComputedStyle(e).opacity === "1"),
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

await page.click('button[type="submit"]');
cek(
  "kosong ditolak dengan 3 pesan",
  (await page.evaluate(() => document.querySelectorAll("form [role=alert]").length)) === 3,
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
  "float dimatikan",
  await page.evaluate(() => getComputedStyle(document.querySelector(".adegan-dalam")).animationName === "none"),
);
cek(
  "kartu tidak punya transisi saat gerak dikurangi",
  await page.evaluate(() => {
    const k = document.querySelector(".kartu");
    return getComputedStyle(k).transitionDuration === "0s";
  }),
  await page.evaluate(() => getComputedStyle(document.querySelector(".kartu")).transitionDuration),
);

// ── 8. kartu: diam = garis solid, melayang = 2px ───────────────
console.log("[kartu]");
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
await page.goto(URL_APP, { waitUntil: "load" });
await page.evaluate(() => document.getElementById("karya").scrollIntoView());
const kartu = await page.$(".kartu-angkat");
const diamKartu = await page.evaluate(() => {
  const s = getComputedStyle(document.querySelector(".kartu-angkat"));
  return { bayangan: s.boxShadow, naik: s.transform };
});
cek(
  "bayangan saat diam hanya garis solid",
  /^rgba?\([\d.,\s]+\)\s+0px 0px 0px 1px$/.test(diamKartu.bayangan),
  diamKartu.bayangan,
);
cek("kartu tidak melayang saat diam", diamKartu.naik === "none", diamKartu.naik);
await kartu.hover();
await new Promise((r) => setTimeout(r, 300));
cek(
  "kartu naik 2px saat disentuh kursor",
  await page.evaluate(() => {
    const t = getComputedStyle(document.querySelector(".kartu-angkat")).transform;
    const m = t.match(/matrix\(1, 0, 0, 1, ([-\d.]+), ([-\d.]+)\)/);
    return m && Math.abs(parseFloat(m[2]) - -2) < 0.6;
  }),
  await page.evaluate(() => getComputedStyle(document.querySelector(".kartu-angkat")).transform),
);

// ── 9. kontrak API pesan ───────────────────────────────────────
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
