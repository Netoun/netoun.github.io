import fs from "node:fs";
import { relative, resolve, sep } from "node:path";
import type { Plugin } from "vite";

const RAW_CSS_TS_PREFIX = "\0raw-css-ts:";
const RAW_CSS_TS_SUFFIX = ".txt";

/**
 * The `.css.ts` file a raw-css-ts id names, or undefined. Do not drop the checks: the dev server
 * answers any `/@id/` URL, so without them `/@id/__x00__raw-css-ts:../../x.css.ts.txt` reads
 * files outside the project (vite-raw-css-ts.test.ts holds them).
 */
export function rawCssTsFile(id: string, root: string): string | undefined {
  if (!id.startsWith(RAW_CSS_TS_PREFIX) || !id.endsWith(RAW_CSS_TS_SUFFIX)) return undefined;
  const file = resolve(root, id.slice(RAW_CSS_TS_PREFIX.length, -RAW_CSS_TS_SUFFIX.length));
  return file.startsWith(root + sep) && file.endsWith(".css.ts") ? file : undefined;
}

export function rawCssTsPlugin(): Plugin {
  let root = process.cwd();

  return {
    name: "raw-css-ts",
    enforce: "pre",
    configResolved(config) {
      root = config.root;
    },
    async resolveId(source, importer) {
      if (!source.endsWith(".css.ts?raw")) return null;
      const resolved = await this.resolve(source.slice(0, -"?raw".length), importer, {
        skipSelf: true,
      });
      if (!resolved) return null;
      return `${RAW_CSS_TS_PREFIX}${relative(root, resolved.id)}${RAW_CSS_TS_SUFFIX}`;
    },
    load(id) {
      const file = rawCssTsFile(id, root);
      if (!file) return null;
      return `export default ${JSON.stringify(fs.readFileSync(file, "utf-8"))};`;
    },
  };
}
