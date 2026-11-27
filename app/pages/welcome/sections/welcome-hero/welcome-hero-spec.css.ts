import { createVar, keyframes, styleVariants } from "@vanilla-extract/css";
import { motion } from "@/styles/motion.css";
import { vars } from "@/styles/theme.css";
import {
  HERO_SPEC_GROUPS,
  HERO_SPEC_HOVER_TARGETS,
  type HeroSpecGroup,
  fileForGroup,
} from "./welcome-hero-spec-data";
import { heroSideBySideXlMedia } from "./welcome-hero-layout.css";

export const heroSpecMedia = heroSideBySideXlMedia;
export const heroSpecMotionMedia = `${heroSpecMedia} and (prefers-reduced-motion: no-preference)`;
export const heroSpecReducedMotion = "(prefers-reduced-motion: reduce)";

export const heroSpecRulesMedia = "screen";
export const heroSpecRulesMotionMedia = "screen and (prefers-reduced-motion: no-preference)";

const root = '[data-section="welcome-hero"]';

export const heroSpecOnSelector = `${root}[data-spec="on"]`;

const litRoot = heroSpecOnSelector;

const anyHoverTarget = `:is(${HERO_SPEC_HOVER_TARGETS.map((group) => `[data-spec-target="${group}"]`).join(", ")}):hover`;

export const heroSpecActive = `${litRoot}[data-spec-file] &, ${litRoot}:has(${anyHoverTarget}) &`;

const litSelectors = (group: HeroSpecGroup) => {
  const hoverable = (HERO_SPEC_HOVER_TARGETS as readonly HeroSpecGroup[]).includes(group);
  return [
    ...(hoverable ? [`${litRoot}:has([data-spec-target="${group}"]:hover) &`] : []),
    `${litRoot}[data-spec-file="${fileForGroup(group)}"]:not(:has(${anyHoverTarget})) &`,
  ];
};

export const heroSpecLit = Object.fromEntries(
  HERO_SPEC_GROUPS.map((group) => [group, litSelectors(group).join(", ")]),
) as Record<HeroSpecGroup, string>;

export const specLift = createVar();
export const specDim = createVar();

export const heroSpecGroup = styleVariants(
  Object.fromEntries(HERO_SPEC_GROUPS.map((group) => [group, group])) as Record<
    HeroSpecGroup,
    HeroSpecGroup
  >,
  (group) => ({
    vars: { [specLift]: "0", [specDim]: "1" },
    selectors: {
      [heroSpecActive]: { vars: { [specDim]: "0.45" } },
      [heroSpecLit[group]]: { vars: { [specLift]: "1", [specDim]: "1" } },
    },
  }),
);

export const heroSpecShown = styleVariants(
  { block: "block", flex: "flex", inlineFlex: "inline-flex" } as const,
  (display) => ({
    display: "none",
    "@media": {
      [heroSpecMedia]: {
        selectors: { [`${heroSpecOnSelector} &`]: { display } },
      },
    },
  }),
);

export const specType = {
  tab: "0.6875rem",
  note: "0.625rem",
  swatch: "0.5625rem",
} as const;

export const specInk = {
  line: vars.colors.background,
  mint: vars.colors.secondary,
  gold: vars.colors.primary,
} as const;

export const specTransition = `opacity ${motion.duration.base} ${motion.easing.out}, color ${motion.duration.base} ${motion.easing.out}`;

export const specDrawX = keyframes({
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0)" },
});

export const specDrawY = keyframes({
  from: { clipPath: "inset(0 0 100% 0)" },
  to: { clipPath: "inset(0)" },
});

export const specFadeDown = keyframes({
  from: { opacity: 0, translate: "0 -0.375rem" },
});

export const specRise = keyframes({
  from: { opacity: 0, translate: "0 0.3125rem" },
});

export const specFadeIn = keyframes({
  from: { opacity: 0 },
});

export const specSweepWindow = "10rem";

const sweepFrames = (property: "maskPosition" | "backgroundPosition") =>
  keyframes({
    "0%": { [property]: `-${specSweepWindow} 0`, opacity: 0 },
    "15%": { opacity: 1 },
    "100%": { [property]: `calc(100% + ${specSweepWindow}) 0`, opacity: 0 },
  });

export const specSweepMask = sweepFrames("maskPosition");
export const specSweepBackground = sweepFrames("backgroundPosition");

export const specBlip = keyframes({
  "50%": { opacity: 0.3 },
});
