// Captures real screenshots of the running site: desktop, mobile and a 1280x640 banner.
// Run from the repo root: node tools/make-screenshots.mjs
// Needs Playwright with Chromium installed.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "screenshots");
fs.mkdirSync(out, { recursive: true });

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const file = path.join(root, urlPath === "/" ? "index.html" : urlPath);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const problems = [];

function watch(page, name) {
  page.on("console", (m) => { if (m.type() === "error") problems.push(`${name} console: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`${name} pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`${name} failed request: ${r.url()}`));
}

async function open(ctx, name) {
  const page = await ctx.newPage();
  watch(page, name);
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
  return page;
}

// Desktop: 1440x1000
const dctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: "light" });
const dpage = await open(dctx, "desktop");
const dcards = await dpage.locator("#cards .change").count();
if (dcards !== 10) problems.push(`desktop expected 10 cards, got ${dcards}`);
await dpage.screenshot({ path: path.join(out, "desktop.png") });
await dctx.close();

// Banner: 1280x640
const bctx = await browser.newContext({ viewport: { width: 1280, height: 640 }, colorScheme: "light" });
const bpage = await open(bctx, "banner");
await bpage.screenshot({ path: path.join(out, "banner.png") });
await bctx.close();

// Mobile: 390x844 at 2x
const mctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  colorScheme: "light"
});
const mpage = await open(mctx, "mobile");
const mcards = await mpage.locator("#cards .change").count();
if (mcards !== 10) problems.push(`mobile expected 10 cards, got ${mcards}`);
const overflow = await mpage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
if (overflow) problems.push("mobile has horizontal overflow");
await mpage.screenshot({ path: path.join(out, "mobile.png") });
await mctx.close();

await browser.close();
server.close();

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Screenshots written:", fs.readdirSync(out).filter((f) => f.endsWith(".png")).join(", "));
