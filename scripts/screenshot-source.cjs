// Screenshot a cited web page for a post, with a watermark strip at the bottom that names
// the site and the capture date. Prints the date so the caption can say it.
//
//   node scripts/screenshot-source.cjs <url> <out.jpg> [--width 1280] [--height 800]
//        [--scroll 0] [--selector "main"] [--hide ".cookie,.banner"] [--zoom 1]
//
// --selector crops to one element (e.g. an abstract or a figure). --scroll moves down N px
// first. --hide removes overlays (cookie banners, sticky headers) before the capture.
const path = require("path");
const fs = require("fs");
const puppeteer = require(path.join(process.cwd(), "node_modules", "puppeteer"));
const sharp = require(path.join(process.cwd(), "node_modules", "sharp"));

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : args[i + 1];
};
const pos = args.filter((a, i) => !a.startsWith("--") && !(args[i - 1] || "").startsWith("--"));
const [url, out] = pos;
if (!url || !out) {
  console.error("usage: node scripts/screenshot-source.cjs <url> <out.jpg> [--width 1280] [--height 800] [--scroll 0] [--selector css] [--hide css] [--zoom 1]");
  process.exit(2);
}
const width = Number(opt("width", 1280));
const height = Number(opt("height", 800));
const zoom = Number(opt("zoom", 1));

(async () => {
  const launch = {};
  const sysChrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  if (process.env.PUPPETEER_EXECUTABLE_PATH) launch.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  else if (fs.existsSync(sysChrome)) launch.executablePath = sysChrome;
  const browser = await puppeteer.launch(launch);
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: zoom });
  await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36");
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  const hide = opt("hide", "");
  await page.evaluate((hide) => {
    const sel = ['[id*="cookie" i]', '[class*="cookie" i]', '[id*="consent" i]', '[class*="consent" i]', hide].filter(Boolean).join(",");
    document.querySelectorAll(sel).forEach((e) => e.remove());
  }, hide);
  const scroll = Number(opt("scroll", 0));
  if (scroll) await page.evaluate((y) => window.scrollTo(0, y), scroll);
  // --text "phrase": scroll so the paragraph containing it sits near the top, and highlight it.
  const text = opt("text", "");
  if (text) {
    const found = await page.evaluate((t) => {
      const els = [...document.querySelectorAll("p, li, blockquote, h1, h2, h3, figcaption, td")];
      const el = els.find((e) => e.textContent.includes(t));
      if (!el) return false;
      el.style.background = "#fef08a";
      el.style.boxShadow = "0 0 0 6px #fef08a";
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 160);
      return true;
    }, text);
    if (!found) throw new Error(`text not found: ${text}`);
  }
  await new Promise((r) => setTimeout(r, 800));
  const selector = opt("selector", "");
  let buf;
  if (selector) {
    const el = await page.$(selector);
    if (!el) throw new Error(`selector not found: ${selector}`);
    buf = await el.screenshot();
  } else {
    buf = await page.screenshot();
  }
  await browser.close();

  // Watermark strip: exact page URL (host + path + query), capture date, and the blog name.
  const date = new Date().toISOString().slice(0, 10);
  const u = new URL(url);
  const host = u.hostname.replace(/^www\./, "");
  let shown = (host + u.pathname + u.search).replace(/\/$/, "");
  const meta = await sharp(buf).metadata();
  const w = meta.width;
  const bar = Math.round(30 * zoom);
  const fs_ = Math.round(14 * zoom);
  // Estimate the text width (~0.55 em per character) and keep it clear of the right-hand
  // "rdjarbeng.com" label (~160px). If the URL is too long, shorten the middle with an ellipsis.
  const charW = 0.55 * fs_;
  const avail = w - 12 * zoom - 160 * zoom;
  const fixedLen = `Screenshot of  · captured ${date}`.length;
  const maxChars = Math.floor(avail / charW) - fixedLen;
  if (shown.length > maxChars) {
    const keep = Math.max(maxChars - 1, 2);
    const head = Math.ceil(keep * 0.6);
    const tail = keep - head;
    shown = shown.slice(0, head) + "…" + shown.slice(shown.length - tail);
  }
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${bar}">
    <rect width="100%" height="100%" fill="#1f2937"/>
    <text x="${12 * zoom}" y="${bar * 0.68}" font-family="Segoe UI, Arial" font-size="${fs_}" fill="#e5e7eb">Screenshot of ${esc(shown)} · captured ${date}</text>
    <text x="${w - 12 * zoom}" y="${bar * 0.68}" font-family="Segoe UI, Arial" font-size="${fs_}" fill="#9ca3af" text-anchor="end">rdjarbeng.com</text>
  </svg>`;
  await sharp(buf)
    .extend({ bottom: bar, background: "#1f2937" })
    .composite([{ input: Buffer.from(svg), gravity: "south" }])
    .jpeg({ quality: 85 })
    .toFile(out);
  console.log(JSON.stringify({ out, url, host, shown, date }));
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
