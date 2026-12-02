import { copyFile } from "node:fs/promises";
import path from "node:path";
import type { Config } from "@react-router/dev/config";
import { EXPERIMENT_SLUGS } from "./app/features/labs/data/experiment-slugs";

export default {
  ssr: false,
  async prerender() {
    return ["/", "/labs", ...EXPERIMENT_SLUGS.map((slug) => `/labs/${slug}`), "/cv", "/cv/fr"];
  },
  async buildEnd({ reactRouterConfig }) {
    const client = path.join(reactRouterConfig.buildDirectory, "client");
    await copyFile(path.join(client, "__spa-fallback.html"), path.join(client, "404.html"));
  },
} satisfies Config;
