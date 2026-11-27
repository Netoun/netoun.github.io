import { experiences } from "@/features/experiences/data/experiences-data";
import { projects } from "@/features/projects/data/projects-data";
import type { EvidenceSource, SitePackages } from "@/features/skills/data/skills-data.types";

export const skillEvidence: EvidenceSource[] = [
  ...projects.map((project) => ({
    kind: "project" as const,
    label: project.title,
    tags: project.tags,
  })),
  ...experiences.map((experience) => ({
    kind: "job" as const,
    label: experience.company,
    tags: [...experience.stack, ...experience.projects.flatMap((project) => project.stack)],
  })),
  ...Object.entries(__LAB_TAGS__).map(([slug, tags]) => ({
    kind: "lab" as const,
    label: slug,
    tags,
  })),
];

export const sitePackages: SitePackages = __SITE_PACKAGES__;
