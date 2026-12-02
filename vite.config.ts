/// <reference types="vitest/config" />
import { execSync } from "node:child_process";
import fs from "node:fs";
import { reactRouter } from "@react-router/dev/vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { defineConfig, type Plugin } from "vite";
import { EXPERIMENT_SLUGS } from "./app/features/labs/data/experiment-slugs.ts";
import { rawCssTsPlugin } from "./vite-raw-css-ts.ts";

const SITE_URL = "https://www.netoun.com";

const PRERENDERED_PATHS = [
  "/",
  "/labs",
  ...EXPERIMENT_SLUGS.map((slug) => `/labs/${slug}`),
  "/cv",
  "/cv/fr",
];

const UNLISTED_PATHS = new Set(["/cv", "/cv/fr"]);

function sitemapPriority(path: string): string {
  if (path === "/") return "1.0";
  return path === "/labs" ? "0.8" : "0.6";
}

function sitemapPlugin(): Plugin {
  return {
    name: "generate-sitemap",
    apply: "build",
    generateBundle() {
      if (this.environment.name !== "client") return;

      const pages = PRERENDERED_PATHS.filter((path) => !UNLISTED_PATHS.has(path)).map((path) => ({
        url: `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`,
        priority: sitemapPriority(path),
      }));
      const urls = pages
        .map(
          (page) => `  <url>
    <loc>${page.url}</loc>
    <changefreq>monthly</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
        )
        .join("\n");

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
      });
    },
  };
}

function readLabTags(): Record<string, string[]> {
  return Object.fromEntries(
    EXPERIMENT_SLUGS.map((slug) => {
      const file = `./app/features/labs/experiments/${slug}/${slug}.experiment.ts`;
      const source = fs.readFileSync(new URL(file, import.meta.url), "utf-8");
      const list = source.match(/\btags:\s*\[([^\]]*)\]/)?.[1];
      if (list === undefined) throw new Error(`${file}: no tags array`);
      return [slug, [...list.matchAll(/"([^"]+)"/g)].map((match) => match[1])];
    }),
  );
}

function readBuildCommit(): string {
  const fromPages = process.env.CF_PAGES_COMMIT_SHA;
  if (fromPages) return fromPages.slice(0, 7);
  try {
    return execSync("git rev-parse --short=7 HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "";
  }
}

function readSitePackages(): { dependencies: string[]; packageManager: string } {
  const manifest = JSON.parse(fs.readFileSync(new URL("./package.json", import.meta.url), "utf-8"));
  return {
    dependencies: Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }).toSorted(),
    packageManager: String(manifest.packageManager ?? "").split("@")[0],
  };
}

export default defineConfig({
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
    __BUILD_COMMIT__: JSON.stringify(readBuildCommit()),
    __PRERENDERED_ROUTES__: JSON.stringify(PRERENDERED_PATHS.length),
    __LAB_TAGS__: JSON.stringify(readLabTags()),
    __SITE_PACKAGES__: JSON.stringify(readSitePackages()),
  },
  plugins: [
    rawCssTsPlugin(),
    sitemapPlugin(),
    !process.env.VITEST && reactRouter(),
    vanillaExtractPlugin(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "vendor-react",
              test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
            },
            { name: "vendor-anime", test: /node_modules[\\/]animejs[\\/]/ },
          ],
        },
      },
    },
  },
  preview: { host: "127.0.0.1" },
  test: {
    environment: "happy-dom",
    setupFiles: ["./test-setup.ts"],
    globals: true,
  },
});
