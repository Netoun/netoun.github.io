import { spawnSync } from "node:child_process";
import { readFile, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, type Browser } from "playwright-core";
import { RESUME_FILES } from "../app/features/site/data/resume.data";
import { CV_LOCALES, CV_NAME, CV_PATHS, type CvLocale } from "../app/pages/cv/data/cv-copy.data";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CLIENT = join(ROOT, "build/client");
const LOCK = join(ROOT, "app/pages/cv/data/cv-pdf.lock.json");
const A4 = { width: 794, height: 1123 };

const build = spawnSync("bun", ["run", "build"], { cwd: ROOT, stdio: "inherit" });
if (build.status !== 0) throw new Error("bun run build failed");

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const server = createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://local").pathname);
  const file = join(CLIENT, normalize(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
  readFile(file).then(
    (body) => {
      response.writeHead(200, {
        "Content-Type": TYPES[extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
    },
    () => {
      response.writeHead(404);
      response.end();
    },
  );
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
if (address === null || typeof address === "string") throw new Error("the server has no port");
const { port } = address;

async function launch(): Promise<Browser> {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch {
    return chromium.launch();
  }
}

interface Printed {
  locale: CvLocale;
  fingerprint: string;
  bytes: number;
}

async function print(browser: Browser, locale: CvLocale): Promise<Printed> {
  const page = await browser.newPage({ viewport: A4 });
  await page.emulateMedia({ media: "print" });
  await page.goto(`http://127.0.0.1:${port}${CV_PATHS[locale]}`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });

  const sheet = await page.evaluate(() => {
    const content = document.querySelector<HTMLElement>("[data-cv-page]");
    const article = content?.closest<HTMLElement>("[data-cv-fingerprint]");
    return {
      fingerprint: article?.dataset.cvFingerprint,
      overflow: content ? content.scrollHeight - content.clientHeight : Number.NaN,
    };
  });
  if (!sheet.fingerprint || Number.isNaN(sheet.overflow)) {
    throw new Error(`${CV_PATHS[locale]} has no sheet to print`);
  }
  if (sheet.overflow > 0) {
    throw new Error(`The ${locale} sheet runs ${sheet.overflow}px past its A4 page: trim the copy`);
  }

  // The route keeps the site's "Netoun - [page]" title and the document's English `lang`; the file
  // carries the name a reader searches and the language it is written in.
  await page.evaluate(
    ({ title, lang }) => {
      document.title = title;
      document.documentElement.lang = lang;
    },
    { title: `${CV_NAME} - CV`, lang: locale },
  );
  const file = join(ROOT, "public", RESUME_FILES[locale]);
  await page.pdf({
    path: file,
    format: "A4",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    printBackground: true,
    pageRanges: "1",
    tagged: true,
  });
  await page.close();
  const { size: bytes } = await stat(file);
  return { locale, fingerprint: sheet.fingerprint, bytes };
}

const browser = await launch();
try {
  const printed = await Promise.all(CV_LOCALES.map((locale) => print(browser, locale)));
  const [{ fingerprint }] = printed;
  if (printed.some((sheet) => sheet.fingerprint !== fingerprint)) {
    throw new Error("The sheets do not carry the same fingerprint");
  }
  await writeFile(LOCK, `${JSON.stringify({ fingerprint }, null, 2)}\n`);
  for (const sheet of printed) {
    console.log(`${RESUME_FILES[sheet.locale]} · ${(sheet.bytes / 1024).toFixed(1)} KB`);
  }
  console.log(`fingerprint ${fingerprint}`);
} finally {
  await browser.close();
  server.close();
}
