import { keyframes, style } from "@vanilla-extract/css";
import { breakpoints } from "@/styles/responsive.css";
import { vars } from "@/styles/theme.css";
import {
  heroColumnGutter,
  heroColumnGutterByBreakpoint,
  heroMorphMedia,
  heroPinMedia,
  heroRimWidth,
  heroScrollTimelineSupports,
} from "../../welcome-hero-layout.css";

const frameRadius = "2.5rem";

const frameTighten = keyframes({
  from: { clipPath: `inset(0 0 round ${frameRadius})` },
  to: { clipPath: `inset(0 ${heroColumnGutter} round ${frameRadius})` },
});

const rimGlass = "blur(4px) saturate(1.8) brightness(1.2)";
const white = (percent: number) => `rgba(255, 255, 255, ${percent / 100})`;
const rimLayer = {
  content: "",
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  borderRadius: "inherit",
} as const;
const rimTighten = keyframes({
  from: { left: 0, right: 0 },
  to: { left: heroColumnGutter, right: heroColumnGutter },
});

export const heroRimMorphAnimation = {
  animationName: rimTighten,
  animationTimingFunction: "linear",
  animationFillMode: "both",
  animationTimeline: "scroll(root block)",
  animationRange: "0 50vh",
} as const;

const shaderRimReady = ':has([data-glass-rim][data-ready="true"])';

export const heroScrollMorphWrapper = style({
  position: "relative",

  "@supports": {
    [heroScrollTimelineSupports]: {
      "@media": {
        [heroPinMedia]: {
          selectors: {
            "&::after": {
              content: "",
              display: "block",
              height: "20vh",
            },
          },
        },
      },
    },
  },
});

export const heroMorphStage = style({
  position: "relative",
  padding: vars.spacing.sm,

  "@supports": {
    [heroScrollTimelineSupports]: {
      "@media": {
        [heroPinMedia]: {
          position: "sticky",
          top: 0,
          zIndex: 41,
        },
      },
    },
  },
});

export const heroMorphFrame = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  minHeight: [`calc(100vh - 2 * ${vars.spacing.sm})`, `calc(100svh - 2 * ${vars.spacing.sm})`],
  overflow: "hidden",
  borderRadius: "1.25rem",
  vars: {
    [heroColumnGutter]: "0px",
    [heroRimWidth]: "0.625rem",
  },

  selectors: {
    "&::before": {
      ...rimLayer,
      zIndex: 29,
      border: `${heroRimWidth} solid transparent`,
      boxShadow: `
        inset -1px -1px 0 ${white(24)},
        inset 1px 1px 0 ${white(8)},
        inset 0 0 0.75rem rgba(0, 0, 0, 0.3)
      `,
    },
    "&::after": {
      ...rimLayer,
      zIndex: 30,
      padding: heroRimWidth,
      background: `linear-gradient(135deg, ${white(14)}, transparent 22% 78%, ${white(8)})`,
      backdropFilter: rimGlass,
      WebkitBackdropFilter: rimGlass,
      boxShadow: `
        inset 0 1px 0 ${white(55)},
        inset 1px 0 0 ${white(22)},
        inset -1px 0 0 ${white(12)},
        inset 0 -1px 0 ${white(16)},
        inset 0 0 0.375rem ${white(6)}
      `,
      mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
      maskComposite: "exclude",
      WebkitMaskComposite: "xor",
    },
    [`&${shaderRimReady}::before, &${shaderRimReady}::after`]: {
      visibility: "hidden",
      transition: "visibility 0s 400ms",
    },
  },

  "@media": {
    [breakpoints.md]: {
      borderRadius: frameRadius,
      vars: { [heroColumnGutter]: heroColumnGutterByBreakpoint.md, [heroRimWidth]: "0.75rem" },
    },
    [breakpoints.lg]: {
      vars: { [heroColumnGutter]: heroColumnGutterByBreakpoint.lg },
    },
    [breakpoints.xl]: {
      vars: { [heroColumnGutter]: heroColumnGutterByBreakpoint.xl },
    },
    [breakpoints["2k"]]: {
      vars: { [heroColumnGutter]: heroColumnGutterByBreakpoint["2k"] },
    },
  },

  "@supports": {
    [heroScrollTimelineSupports]: {
      "@media": {
        [heroMorphMedia]: {
          animationName: frameTighten,
          animationTimingFunction: "linear",
          animationFillMode: "both",
          animationTimeline: "scroll(root block)",
          animationRange: "0 50vh",
          selectors: {
            "&::before, &::after": heroRimMorphAnimation,
          },
        },
      },
    },
  },
});

export const heroMorphContent = style({
  position: "relative",
  flex: 1,
  display: "flex",
  flexDirection: "column",
});
