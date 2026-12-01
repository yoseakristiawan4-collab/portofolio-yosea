// Ambil tangkapan per bagian (bukan full page) supaya mata bisa menilai.
// Pakai: node _verif/ambil-bagian.mjs
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const PORT = process.env.PORT_APP ?? "3311";
mkdirSync("_verif/bagian", { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
// chunk CSS bisa tetap memakai nama hash yang sama setelah build ulang
await page.setCacheEnabled(false);

for (const [tema, lebar] of [
  ["terang", 1440],
  ["gelap", 1440],
  ["terang", 390],
  ["terang", 375],
]) {
  await page.setViewport({ width: lebar, height: 900, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: "load" });
  await page.evaluate((t) => {
    document.documentElement.classList.toggle("dark", t === "gelap");
    localStorage.setItem("tema", t);
  }, tema);
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 400));

  const daftar = await page.evaluate(() => [...document.querySelectorAll("main section")].map((s, i) => ({
    i,
    id: s.id || s.querySelector("h2,h1")?.textContent.trim().slice(0, 16) || i,
    y: s.getBoundingClientRect().top + scrollY,
    h: s.getBoundingClientRect().height,
  })));

  for (const s of daftar) {
    // bagian lebih tinggi dari layar dipotong beberapa kali
    const potong = Math.max(1, Math.ceil(s.h / 900));
    for (let k = 0; k < potong; k++) {
      await page.evaluate((y) => window.scrollTo(0, y), s.y + k * 900);
      await new Promise((r) => setTimeout(r, 250));
      await page.screenshot({
        path: `_verif/bagian/${tema}-${lebar}-${String(s.i).padStart(2, "0")}-${k}.png`,
      });
    }
    console.log(`${tema} ${lebar} bagian ${s.i} "${s.id}" tinggi=${Math.round(s.h)}`);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `_verif/bagian/${tema}-${lebar}-00-sampul.png` });
}
await browser.close();
