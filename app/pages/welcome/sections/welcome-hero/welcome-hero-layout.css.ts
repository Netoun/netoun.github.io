import { createVar } from "@vanilla-extract/css";
import { containerColumn } from "@/components/layouts/container/container.css";
import { breakpoints } from "@/styles/responsive.css";
import { vars } from "@/styles/theme.css";

export const heroSideBySideMedia = `${breakpoints.lg} and (min-height: 40em)`;
export const heroSideBySideXlMedia = `${breakpoints.xl} and (min-height: 40em)`;
export const heroSideBySide2kMedia = `${breakpoints["2k"]} and (min-height: 40em)`;

export const heroScrollTimelineSupports = "(animation-timeline: scroll())";
export const heroMorphMedia = `${breakpoints.md} and (prefers-reduced-motion: no-preference)`;
export const heroPinMedia = `${heroSideBySideMedia} and (prefers-reduced-motion: no-preference)`;

export const heroColumnGutter = createVar();

const gutterFor = ({ maxWidth, padding }: { maxWidth: string; padding: string }) =>
  `calc((100% - min(${maxWidth}, 100% + 2 * ${vars.spacing.sm}) + 2 * ${padding}) / 2)`;

export const heroColumnGutterByBreakpoint = {
  md: gutterFor(containerColumn.md),
  lg: gutterFor(containerColumn.lg),
  xl: gutterFor(containerColumn.xl),
  "2k": gutterFor(containerColumn["2k"]),
} as const;

export const heroPanelPadding = {
  md: vars.spacing.xl,
  lg: vars.spacing["3xl"],
} as const;

export const heroStackedLaptopWidth = {
  base: "min(100%, 400px)",
  md: "460px",
} as const;

export const heroLaptopAspect = "0.69";

export const heroHeaderHeight = "2.5rem";

export const heroRimWidth = createVar();

export const heroHeaderBottom = `calc(${heroRimWidth} + ${heroHeaderHeight})`;

export const heroBaselineInset = {
  xl: vars.spacing.lg,
  "2k": vars.spacing["2xl"],
} as const;

export const heroPanelPaddingBottom = {
  sideBySide: vars.spacing["3xl"],
  xl: "5.5rem",
  "2k": "7rem",
} as const;

export const heroPanelPaddingTop = {
  base: `calc(${heroHeaderHeight} + ${vars.spacing.lg})`,
  lg: vars.spacing["3xl"],
  sideBySide2k: "6rem",
} as const;
