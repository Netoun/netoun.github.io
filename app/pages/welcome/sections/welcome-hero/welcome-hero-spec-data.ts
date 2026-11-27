export const HERO_SPEC_GROUPS = ["heading", "lead", "cta", "gutter", "laptop"] as const;

export type HeroSpecGroup = (typeof HERO_SPEC_GROUPS)[number];

export interface HeroSpecFile {
  id: string;
  label: string;
  groups: readonly HeroSpecGroup[];
}

export const HERO_SPEC_FILES = [
  { id: "content", label: "welcome-hero-section-content.css.ts", groups: ["heading", "lead"] },
  { id: "hero", label: "welcome-hero.css.ts", groups: ["gutter", "cta"] },
  { id: "computer", label: "welcome-hero-computer.css.ts", groups: ["laptop"] },
] as const satisfies readonly HeroSpecFile[];

export type HeroSpecFileId = (typeof HERO_SPEC_FILES)[number]["id"];

export const HERO_SPEC_ENTRY_FILE = "welcome-hero.section.tsx";

export const HERO_SPEC_HOVER_TARGETS = [
  "heading",
  "lead",
  "laptop",
] as const satisfies readonly HeroSpecGroup[];

export const HERO_SPEC_SWATCHES = [
  { token: "primary", name: "Lamplight Gold" },
  { token: "secondary", name: "Phosphor Mint" },
  { token: "tertiary", name: "Ultraviolet Orchid" },
  { token: "background", name: "Warm Paper Beige" },
] as const;

export function fileForGroup(group: HeroSpecGroup): HeroSpecFileId {
  const file = HERO_SPEC_FILES.find((candidate) =>
    (candidate.groups as readonly HeroSpecGroup[]).includes(group),
  );
  if (!file) throw new Error(`No spec file owns the "${group}" group`);
  return file.id;
}

export function isHeroSpecFileId(value: unknown): value is HeroSpecFileId {
  return HERO_SPEC_FILES.some((file) => file.id === value);
}
