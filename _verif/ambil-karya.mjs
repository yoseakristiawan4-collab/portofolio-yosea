// Ambil bukti visual karya: layar publik BK Telsa dari produksi, dan AskTunas
// dari hasil build lokal. Keduanya 1440x900 supaya rasio bingkai 16/10 utuh.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const DIST = "C:/Users/INFINIX/Documents/asktunas-frontend/dist";
const TUJUAN = "_verif/karya";
const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".json": "application/json",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".webmanifest": "application/manifest+json",
};

function sajikan(root, port) {
  const akar = path.resolve(root);
  return new Promise((selesai) => {
    const server = http.createServer((req, res) => {
      const bersih = path.normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
      let berkas = path.resolve(akar, "." + bersih);
      if (!berkas.startsWith(akar)) {
        res.writeHead(403).end("ditolak");
        return;
      }
      if (fs.existsSync(berkas) && fs.statSync(berkas).isDirectory()) berkas = path.join(berkas, "index.html");
      if (!fs.existsSync(berkas)) berkas = path.join(akar, "index.html");
      res.writeHead(200, { "content-type": MIME[path.extname(berkas)] ?? "application/octet-stream" });
      fs.createReadStream(berkas).pipe(res);
    });
    server.on("error", (e) => {
      console.log("server gagal:", String(e).slice(0, 160));
      selesai({ close() {} });
    });
    server.listen(port, "127.0.0.1", () => selesai(server));
  });
}

fs.mkdirSync(TUJUAN, { recursive: true });
const server = await sajikan(DIST, 4181);
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function potret(url, berkas, tunggu = 1200) {
  const page = await browser.newPage();
// chunk CSS bisa tetap memakai nama hash yang sama setelah build ulang
await page.setCacheEnabled(false);
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  try {
    await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
    await new Promise((r) => setTimeout(r, tunggu));
    await page.screenshot({ path: `${TUJUAN}/${berkas}` });
    console.log(`potret ${berkas} <- ${page.url()}`);
  } catch (e) {
    console.log(`GAGAL ${berkas}: ${String(e).slice(0, 160)}`);
  }
  await page.close();
}

await potret("https://bk-telsa.vercel.app", "bk-telsa.png");
await potret("http://127.0.0.1:4181/", "asktunas.png", 2500);
await potret("http://127.0.0.1:4181/chat", "asktunas-chat.png", 2500);

await browser.close();
server.close();
