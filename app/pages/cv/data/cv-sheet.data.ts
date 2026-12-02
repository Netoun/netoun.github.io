import {
  formatDuration,
  formatYearMonth,
  monthsBetween,
  toBranches,
  type StackDomain as LaneDomain,
} from "@/features/experiences/data/experience-log";
import { experiences } from "@/features/experiences/data/experiences-data";
import { EXPERIMENT_SLUGS } from "@/features/labs/data/experiment-slugs";
import {
  DEFAULT_SORT,
  sortProcesses,
  toAddress,
  toProcesses,
  type ProcessStatus,
} from "@/features/projects/data/project-processes";
import { projects } from "@/features/projects/data/projects-data";
import { contactLinks, type ContactLink } from "@/features/site/data/contact-links.data";
import { SITE_URL } from "@/features/site/data/site";
import { STACK_DOMAINS, toDomain } from "@/features/skills/data/skill-fetch";
import { PRACTICES, STACK_TOOLS } from "@/features/skills/data/skills-data";
import type { StackDomain } from "@/features/skills/data/skills-data.types";
import {
  CV_COPY,
  CV_FOLDED_CLIENTS,
  CV_LOCALES,
  CV_NAME,
  CV_PRACTICE_ORDER,
  CV_PROJECT_TITLES,
  CV_SITE_ONLY_PROJECTS,
  CV_SITE_ONLY_TOOLS,
  type CvCopy,
  type CvEducation,
  type CvLocale,
} from "./cv-copy.data";

export interface CvTool {
  name: string;
  domain: StackDomain;
}

export interface CvClient {
  title: string;
  text: string;
  facts: string[];
  domain: LaneDomain;
}

export interface CvJob {
  slug: string;
  company: string;
  role: string;
  period: string;
  duration: string;
  isOpen: boolean;
  domain: LaneDomain;
  text: string;
  tools: CvTool[];
  toolsLabel: string;
  clients: CvClient[];
  foldedClients?: string;
  moreClients: boolean;
}

export interface CvProject {
  slug: string;
  title: string;
  text: string;
  url: string;
  address: string;
  status: ProcessStatus;
}

export interface CvStackGroup {
  domain: StackDomain;
  label: string;
  tools: string[];
}

export interface CvContact {
  key: string;
  value: string;
  href?: string;
}

export interface CvPractice {
  title: string;
  tools: string[];
}

export interface CvSheetLabels {
  sections: CvCopy["sections"];
  moreClients: string;
  pointer: string;
  pointerLabel: string;
}

export interface CvSheet {
  locale: CvLocale;
  labels: CvSheetLabels;
  name: string;
  tagline: string;
  lead: string;
  contacts: CvContact[];
  jobs: CvJob[];
  projects: CvProject[];
  stack: CvStackGroup[];
  practices: CvPractice[];
  education: CvEducation[];
  languages: string[];
}

function toFoldedClients(commits: { title: string }[], lead: string): string | undefined {
  const titles = commits
    .filter((commit) => CV_FOLDED_CLIENTS.includes(commit.title))
    .map((commit) => commit.title);
  return titles.length > 0 ? `${lead} ${titles.join(", ")}` : undefined;
}

function copyOf(copy: Record<string, string>, key: string): string {
  const text = copy[key];
  if (text === undefined) throw new Error(`cv-copy.data.ts has no line for "${key}"`);
  return text;
}

function practiceOf(id: string, copy: CvCopy): CvPractice {
  const practice = PRACTICES.find((entry) => entry.id === id);
  if (practice === undefined) throw new Error(`skills-data.ts has no practice "${id}"`);
  return {
    title: copy.practiceTitles?.[id] ?? practice.title,
    tools: copy.practiceWith[id] ?? practice.with,
  };
}

const toTools = (names: string[]): CvTool[] =>
  names.map((name) => ({ name, domain: toDomain(name) }));

function contactOf(link: ContactLink): CvContact {
  if (link.url.startsWith("mailto:")) {
    return { key: "Mail", value: link.url.slice("mailto:".length), href: link.url };
  }
  const address = toAddress(link.url);
  const value = link.label === "LinkedIn" ? (address.split("/").pop() ?? address) : address;
  return { key: link.label, value, href: link.url };
}

export function toCvSheet(now: string, locale: CvLocale): CvSheet {
  const copy = CV_COPY[locale];
  const month = copy.dates?.month ?? formatYearMonth;
  const span = (months: number) => formatDuration(months, copy.dates?.units);
  const host = new URL(SITE_URL).hostname;
  const branches = toBranches(experiences, now);
  const first = branches.at(-1);
  const current = branches.find((branch) => branch.isOpen) ?? branches[0];
  const mail = contactLinks.find((link) => link.url.startsWith("mailto:"));
  const profiles = contactLinks.filter((link) => link !== mail);

  const contacts: CvContact[] = [
    ...(mail ? [contactOf(mail)] : []),
    ...profiles.map(contactOf),
    { key: copy.contacts.location, value: current.location },
  ];
  if (first) {
    contacts.push({
      key: "Uptime",
      value: `${span(monthsBetween(first.start, now))} · ${copy.contacts.since} ${month(first.start)}`,
    });
  }

  const byDomain = new Map<StackDomain, string[]>(STACK_DOMAINS.map((domain) => [domain, []]));
  for (const tool of STACK_TOOLS) {
    if (!CV_SITE_ONLY_TOOLS.includes(tool)) byDomain.get(toDomain(tool))?.push(tool);
  }

  return {
    locale,
    labels: {
      sections: copy.sections,
      moreClients: copy.moreClients,
      pointer: copy.pointer(EXPERIMENT_SLUGS.length),
      pointerLabel: copy.moreOn(host),
    },
    name: CV_NAME,
    tagline: copy.tagline,
    lead: copy.lead,
    contacts,
    jobs: branches.map((branch) => ({
      slug: branch.slug,
      company: branch.company,
      role: copy.roles?.[branch.slug] ?? branch.role,
      period: `${month(branch.start)} – ${branch.end ? month(branch.end) : (copy.dates?.now ?? branch.endLabel)}`,
      duration: span(branch.months),
      isOpen: branch.isOpen,
      domain: branch.domain,
      text: copyOf(copy.jobs, branch.slug),
      tools: toTools(branch.stack),
      toolsLabel: copy.stackOf(branch.company),
      clients: branch.commits
        .filter((commit) => !CV_FOLDED_CLIENTS.includes(commit.title))
        .map((commit) => ({
          title: commit.title,
          text: copyOf(copy.clients, commit.title),
          facts: copy.clientFacts[commit.title] ?? [],
          domain: commit.domain,
        })),
      foldedClients: toFoldedClients(branch.commits, copy.foldedLead),
      moreClients: branch.moreProjects,
    })),
    projects: sortProcesses(toProcesses(projects), DEFAULT_SORT)
      .filter((process) => !CV_SITE_ONLY_PROJECTS.includes(process.id))
      .map((process) => ({
        slug: process.id,
        title: CV_PROJECT_TITLES[process.id] ?? process.title,
        text: copyOf(copy.projects, process.id),
        url: process.url,
        address: process.address,
        status: process.status,
      })),
    stack: STACK_DOMAINS.map((domain) => ({
      domain,
      label: copy.domains[domain],
      tools: byDomain.get(domain) ?? [],
    })).filter((group) => group.tools.length > 0),
    practices: CV_PRACTICE_ORDER.map((id) => practiceOf(id, copy)),
    education: copy.education,
    languages: copy.languages,
  };
}

const FINGERPRINT_MONTH = "1970-01";

export function cvFingerprint(): string {
  let hash = 0x811c9dc5;
  const sheets = CV_LOCALES.map((locale) => toCvSheet(FINGERPRINT_MONTH, locale));
  for (const char of JSON.stringify(sheets)) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
