import { getTagColor } from "@/components/primitives/tag/tag.component";
import type { Experience } from "./experiences-data.types";

export type StackDomain = "frontend" | "backend" | "creative" | "systems";
export type DomainMix = Record<StackDomain, number>;

export const STACK_DOMAINS: StackDomain[] = ["frontend", "backend", "creative", "systems"];

export const TENURE_SEGMENT_MONTHS = 2;

const MONTH_LABELS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function monthIndex(yearMonth: string): number {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + (month - 1);
}

export function monthsBetween(start: string, end: string): number {
  return Math.max(0, monthIndex(end) - monthIndex(start));
}

export interface DurationUnits {
  year: string;
  month: string;
}

const DURATION_UNITS: DurationUnits = { year: "Y", month: "M" };

export function formatDuration(months: number, units: DurationUnits = DURATION_UNITS): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years > 0 && rest > 0) return `${years}${units.year} ${rest}${units.month}`;
  if (years > 0) return `${years}${units.year}`;
  return `${rest}${units.month}`;
}

export function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-").map(Number);
  return `${MONTH_LABELS[month - 1]} ${year}`;
}

export function countDomains(tags: string[]): DomainMix {
  const mix: DomainMix = { frontend: 0, backend: 0, creative: 0, systems: 0 };
  for (const tag of tags) {
    const color = getTagColor(tag);
    if (color !== "default") mix[color] += 1;
  }
  return mix;
}

export function mainDomain(mix: DomainMix): StackDomain {
  return STACK_DOMAINS.reduce((best, domain) => (mix[domain] > mix[best] ? domain : best));
}

export interface LogCommit {
  title: string;
  description: string;
  url?: string;
  stack: string[];
  domain: StackDomain;
}

export interface LogBranch {
  slug: string;
  company: string;
  role: string;
  location: string;
  description?: string;
  start: string;
  end?: string;
  isOpen: boolean;
  startLabel: string;
  endLabel: string;
  months: number;
  duration: string;
  tenureSegments: number;
  domain: StackDomain;
  mix: DomainMix;
  stack: string[];
  commits: LogCommit[];
  moreProjects: boolean;
}

export function toBranches(experiences: Experience[], now: string): LogBranch[] {
  return experiences
    .toSorted((a, b) => b.start.localeCompare(a.start))
    .map((experience) => {
      const tags = [
        ...experience.stack,
        ...experience.projects.flatMap((project) => project.stack),
      ];
      const mix = countDomains(tags);
      const months = monthsBetween(experience.start, experience.end ?? now);
      return {
        slug: experience.slug,
        company: experience.company,
        role: experience.role,
        location: experience.location,
        description: experience.description,
        start: experience.start,
        end: experience.end,
        isOpen: experience.end === undefined,
        startLabel: formatYearMonth(experience.start),
        endLabel: experience.end ? formatYearMonth(experience.end) : "NOW",
        months,
        duration: formatDuration(months),
        tenureSegments: Math.max(1, Math.round(months / TENURE_SEGMENT_MONTHS)),
        domain: mainDomain(mix),
        mix,
        stack: experience.stack,
        commits: experience.projects.map((project) => ({
          ...project,
          domain: mainDomain(countDomains(project.stack)),
        })),
        moreProjects: experience.moreProjects ?? false,
      };
    });
}

export interface LogRef {
  label: string;
  kind: "head" | "branch" | "main" | "tag";
}

export function shortHash(seed: string): string {
  let hash = 0x811c9dc5;
  for (const char of seed) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

export type LogRow =
  | { kind: "tip"; hash: string; refs: LogRef[] }
  | { kind: "commit"; hash: string; commit: LogCommit }
  | { kind: "elided" }
  | { kind: "merge"; hash: string; refs: LogRef[] }
  | { kind: "root"; hash: string; refs: LogRef[] }
  | { kind: "fork" }
  | { kind: "merge-in" };

export type MainRail = "behind" | "tip" | "start" | "solid";

export interface LogGroup {
  branch: LogBranch;
  rows: LogRow[];
  main: MainRail;
  endsAtRoot: boolean;
}

export function toLogGroups(branches: LogBranch[]): LogGroup[] {
  let mainTipSeen = false;

  return branches.map((branch, index) => {
    const rows: LogRow[] = [];
    const endsAtRoot = index === branches.length - 1;
    let main: MainRail = mainTipSeen ? "solid" : "behind";

    if (!branch.isOpen && branch.end) {
      const refs: LogRef[] = [];
      if (!mainTipSeen) {
        refs.push(
          index === 0 ? { label: "HEAD -> main", kind: "head" } : { label: "main", kind: "main" },
        );
        main = index === 0 ? "start" : "tip";
      }
      refs.push({ label: `tag: ${branch.end}`, kind: "tag" });
      rows.push(
        { kind: "merge", hash: shortHash(`merge ${branch.slug}`), refs },
        { kind: "merge-in" },
      );
      mainTipSeen = true;
    }

    rows.push({
      kind: "tip",
      hash: shortHash(branch.slug),
      refs: [
        branch.isOpen
          ? { label: `HEAD -> ${branch.slug}`, kind: "head" }
          : { label: branch.slug, kind: "branch" },
      ],
    });
    for (const commit of branch.commits)
      rows.push({ kind: "commit", hash: shortHash(`${branch.slug} ${commit.title}`), commit });
    if (branch.moreProjects) rows.push({ kind: "elided" });
    rows.push({ kind: "fork" });
    if (endsAtRoot)
      rows.push({
        kind: "root",
        hash: shortHash(`root ${branch.slug}`),
        refs: [{ label: `tag: ${branch.start}`, kind: "tag" }],
      });

    return { branch, rows, main, endsAtRoot };
  });
}

export interface LogSummary {
  since: string;
  total: string;
  branches: number;
  merged: number;
}

export function logSummary(branches: LogBranch[], now: string): LogSummary {
  const first = branches.map((branch) => branch.start).toSorted()[0] ?? now;
  return {
    since: formatYearMonth(first),
    total: formatDuration(monthsBetween(first, now)),
    branches: branches.length,
    merged: branches.filter((branch) => !branch.isOpen).length,
  };
}
