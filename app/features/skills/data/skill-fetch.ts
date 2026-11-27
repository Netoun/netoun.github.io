import { getTagColor } from "@/components/primitives/tag/tag.component";
import type {
  EvidenceSource,
  Receipt,
  SitePackages,
  StackDomain,
  StackGroup,
  StackTool,
} from "./skills-data.types";

export const STACK_DOMAINS: StackDomain[] = [
  "frontend",
  "backend",
  "creative",
  "systems",
  "tooling",
];

const TOOL_ALIASES: Partial<Record<string, string[]>> = {
  "Vanilla Extract": ["CSS + Vanilla Extract", "CSS / Vanilla Extract"],
  "Canvas 2D": ["Canvas"],
  Monorepos: ["Monorepo"],
  Queues: ["Queue"],
};

const SITE_PACKAGES: Partial<Record<string, string>> = {
  React: "react",
  TypeScript: "typescript",
  "Vanilla Extract": "@vanilla-extract/css",
  "React Router": "react-router",
  "React Aria": "react-aria-components",
  "anime.js": "animejs",
  Vite: "vite",
  Vitest: "vitest",
};

export function toDomain(tool: string): StackDomain {
  const color = getTagColor(tool);
  return color === "default" ? "tooling" : color;
}

export function findReceipt(tool: string, sources: EvidenceSource[], site: SitePackages): Receipt {
  const names = new Set([tool, ...(TOOL_ALIASES[tool] ?? [])]);
  const labels = (kind: EvidenceSource["kind"]) =>
    sources
      .filter((source) => source.kind === kind && source.tags.some((tag) => names.has(tag)))
      .map((source) => source.label);

  const dependency = SITE_PACKAGES[tool];
  let siteEntry: string | null = null;
  if (dependency && site.dependencies.includes(dependency)) siteEntry = dependency;
  else if (site.packageManager === tool.toLowerCase()) siteEntry = "packageManager";

  return {
    projects: labels("project"),
    jobs: labels("job"),
    labs: labels("lab"),
    site: siteEntry,
  };
}

export function hasReceipt(receipt: Receipt): boolean {
  return (
    receipt.projects.length + receipt.jobs.length + receipt.labs.length > 0 || receipt.site !== null
  );
}

export function toStackGroups(
  tools: string[],
  sources: EvidenceSource[],
  site: SitePackages,
): StackGroup[] {
  const byDomain = new Map<StackDomain, StackTool[]>(STACK_DOMAINS.map((domain) => [domain, []]));
  for (const name of tools) {
    byDomain.get(toDomain(name))?.push({ name, receipt: findReceipt(name, sources, site) });
  }
  return STACK_DOMAINS.map((domain) => ({ domain, tools: byDomain.get(domain) ?? [] })).filter(
    (group) => group.tools.length > 0,
  );
}

const counted = (count: number, word: string) => `${count} ${word}${count > 1 ? "s" : ""}`;

export function formatReceipt(receipt: Receipt): string {
  const parts: string[] = [];
  if (receipt.projects.length > 0) {
    parts.push(`${counted(receipt.projects.length, "project")}: ${receipt.projects.join(", ")}`);
  }
  if (receipt.jobs.length > 0) {
    parts.push(`${counted(receipt.jobs.length, "job")}: ${receipt.jobs.join(", ")}`);
  }
  if (receipt.labs.length > 0) {
    parts.push(`${counted(receipt.labs.length, "lab")}: ${receipt.labs.join(", ")}`);
  }
  if (receipt.site) parts.push(`this site's package.json (${receipt.site})`);
  return parts.join(" · ");
}
