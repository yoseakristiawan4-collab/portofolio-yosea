// Intip apa yang ditampilkan https://bk-telsa.vercel.app ke publik sebelum
// layarnya dipakai sebagai bukti visual di kartu karya.
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

try {
  await page.goto("https://bk-telsa.vercel.app", { waitUntil: "networkidle2", timeout: 60000 });
  console.log("url akhir :", page.url());
  console.log("judul     :", await page.title());
  const teks = await page.evaluate(() => document.body?.innerText ?? "");
  console.log("teks      :", teks.replace(/\s+/g, " ").slice(0, 600));
  const tautan = await page.evaluate(() =>
    [...document.querySelectorAll("a, button, input")].slice(0, 30).map((e) => `${e.tagName}:${(e.innerText || e.placeholder || e.type || "").trim().slice(0, 28)}`),
  );
  console.log("kontrol   :", tautan.join(" | "));
  await page.screenshot({ path: "_verif/bktelsa-awal.png" });
  console.log("Screenshot tersimpan di _verif/bktelsa-awal.png");
} catch (e) {
  console.log("GAGAL:", String(e).slice(0, 300));
} finally {
  await browser.close();
}
