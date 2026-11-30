// Ukur tampilan portofolio: luber horizontal, teks kecil, kontras, permukaan putih.
// Jalankan: node _verif/ukur-tampilan.mjs  (server produksi harus hidup di PORT_APP)
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const PORT = process.env.PORT_APP ?? "3311";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const lebar = [390, 768, 1024, 1440];
const tema = ["terang", "gelap"];
mkdirSync("_verif/tampilan", { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
page.on("console", (m) => m.type() === "error" && console.log("CONSOLE:", m.text()));

const probe = () =>
  page.evaluate(() => {
    const warna = (s) => {
      const m = s.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const [r, g, b, a] = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
      return { r, g, b, a: a === undefined ? 1 : a / 255 };
    };
    const campur = (depan, belakang) => {
      if (depan.a >= 1) return depan;
      const k = depan.a;
      return {
        r: depan.r * k + belakang.r * (1 - k),
        g: depan.g * k + belakang.g * (1 - k),
        b: depan.b * k + belakang.b * (1 - k),
        a: 1,
      };
    };
    const kanal = (c) => {
      const s = c / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    const lums = (c) => 0.2126 * kanal(c.r) + 0.7152 * kanal(c.g) + 0.0722 * kanal(c.b);
    const banding = (a, b) => {
      const [x, y] = [lums(a), lums(b)].sort((m, n) => n - m);
      return (x + 0.05) / (y + 0.05);
    };

    const dasar = campur(warna(getComputedStyle(document.body).backgroundColor), {
      r: 255,
      g: 255,
      b: 255,
      a: 1,
    });

    const latarnya = (el) => {
      let c = el;
      let timbunan = [];
      while (c && c !== document.documentElement) {
        const w = warna(getComputedStyle(c).backgroundColor);
        if (w && w.a > 0) timbunan.push(w);
        if (w && w.a >= 1) break;
        c = c.parentElement;
      }
      let hasil = timbunan.length ? timbunan[0] : dasar;
      // timbunan[0] paling depan; sisanya di belakang; terakhir dasar
      for (let i = 1; i < timbunan.length; i++) hasil = campur(hasil, timbunan[i]);
      return campur(hasil, dasar);
    };

    const iw = window.innerWidth;
    let luber = 0;
    let keluar = 0;
    let teksKecil = 0;
    let kontrasRendah = 0;
    let putihPolos = 0;
    const contoh = [];

    for (const el of document.querySelectorAll("body *")) {
      const g = getComputedStyle(el);
      if (g.display === "none" || g.visibility === "hidden" || g.opacity === "0") continue;
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      if (g.position === "fixed") continue;
      if (b.right > iw + 1 || b.left < -1) {
        keluar++;
        if (contoh.length < 4) contoh.push(`keluar:${el.tagName}.${el.className}`.slice(0, 90));
      }
      if (el.scrollWidth > el.clientWidth + 1 && g.overflowX === "visible") luber++;

      const fs = parseFloat(g.fontSize);
      const punyaTeks = [...el.childNodes].some(
        (n) => n.nodeType === 3 && n.textContent.trim().length,
      );
      if (punyaTeks) {
        if (fs < 12) teksKecil++;
        const bg = latarnya(el);
        const rasio = banding(warna(g.color), bg);
        const batas = fs >= 24 || (fs >= 18.66 && g.fontWeight >= 700) ? 3 : 4.5;
        if (rasio < batas) {
          kontrasRendah++;
          if (contoh.length < 8)
            contoh.push(`kontras:${rasio.toFixed(2)}<${batas} ${el.tagName} "${el.textContent.trim().slice(0, 24)}"`);
        }
      }

      // permukaan besar tidak boleh putih polos
      if (b.width >= 240 && b.height >= 120) {
        const w = warna(g.backgroundColor);
        if (w && w.a >= 1 && w.r >= 250 && w.g >= 250 && w.b >= 250) {
          putihPolos++;
          if (contoh.length < 10) contoh.push(`putih:${el.tagName}.${String(el.className).slice(0, 40)}`);
        }
      }
    }

    return {
      dokumen: document.documentElement.scrollWidth,
      jendela: iw,
      luberDokumen: Math.max(0, document.documentElement.scrollWidth - iw),
      keluar,
      luber,
      teksKecil,
      kontrasRendah,
      putihPolos,
      contoh,
      tinggi: document.documentElement.scrollHeight,
    };
  });

console.log("tema   lebar | luberDoc keluar teks<12 kontras putih tinggi");
for (const t of tema) {
  for (const w of lebar) {
    await page.setViewport({ width: w, height: 900, deviceScaleFactor: 1 });
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "load" });
    await page.evaluate((temaPilih) => {
      document.documentElement.classList.toggle("dark", temaPilih === "gelap");
    }, t);
    await page.evaluate(() => document.fonts.ready);
    // guliri supaya semua bagian muncul, lalu kembali ke atas
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 350));
    const h = await probe();
    console.log(
      `${t.padEnd(6)} ${String(w).padStart(5)} | ${String(h.luberDokumen).padStart(8)} ${String(h.keluar).padStart(6)} ${String(h.teksKecil).padStart(7)} ${String(h.kontrasRendah).padStart(7)} ${String(h.putihPolos).padStart(5)} ${String(h.tinggi).padStart(6)}`,
    );
    if (h.contoh.length) console.log("       contoh:", h.contoh.join(" | "));
    await page.screenshot({ path: `_verif/tampilan/${t}-${w}.png`, fullPage: true });
  }
}

await browser.close();
console.log("selesai");
