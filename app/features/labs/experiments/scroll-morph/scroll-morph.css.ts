import { createVar, keyframes, style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

export const morphGutter = createVar();
export const morphRange = createVar();
export const morphRadius = createVar();

export const morphSupports = "(animation-timeline: scroll())";
export const morphMotion = "(prefers-reduced-motion: no-preference)";

const frameTighten = keyframes({
  from: { clipPath: `inset(0 0 round ${morphRadius})` },
  to: { clipPath: `inset(0 ${morphGutter} round ${morphRadius})` },
});

export const scroller = style({
  position: "relative",
  height: "24rem",
  overflowY: "auto",
  overscrollBehavior: "contain",
  scrollTimeline: "--lab-morph block",
  borderRadius: vars.radius.md,
  backgroundColor: vars.colors.background,
});

export const pin = style({
  position: "sticky",
  top: 0,
  zIndex: 1,
  padding: vars.spacing.sm,
});

export const frame = style({
  position: "relative",
  height: "15rem",
  overflow: "hidden",
  clipPath: `inset(0 0 round ${morphRadius})`,
  "@supports": {
    [morphSupports]: {
      "@media": {
        [morphMotion]: {
          animationName: frameTighten,
          animationTimingFunction: "linear",
          animationFillMode: "both",
          animationTimeline: "--lab-morph",
          animationRange: `0 ${morphRange}`,
        },
      },
    },
  },
});
