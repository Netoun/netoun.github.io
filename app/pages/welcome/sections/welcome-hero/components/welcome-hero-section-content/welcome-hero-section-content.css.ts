import { keyframes, style } from "@vanilla-extract/css";
import { motion } from "@/styles/motion.css";
import { breakpoints } from "@/styles/responsive.css";
import { vars } from "@/styles/theme.css";
import { specNoteDelay } from "../spec-note/welcome-hero-spec-note.css";
import {
  heroSpecLit,
  heroSpecRulesMedia,
  heroSpecRulesMotionMedia,
  heroSpecOnSelector,
  specDim,
  specDrawX,
  specDrawY,
  specInk,
  specLift,
  specSweepBackground,
  specSweepMask,
  specSweepWindow,
  specTransition,
} from "../../welcome-hero-spec.css";
import { weight } from "@styles/weight";

const heroTextSettle = keyframes({
  from: { opacity: 0.25, transform: "translateY(0.75rem)" },
});

const settle = (duration: string, delay: string) =>
  `${heroTextSettle} ${duration} ${motion.easing.signature} ${delay} backwards`;

const reducedMotion = "(prefers-reduced-motion: reduce)";

export const welcomeContentStyle = style({
  position: "relative",
  zIndex: 20,
  minWidth: 0,
  color: vars.colors.background,
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing.lg,

  "@media": {
    [breakpoints.md]: {
      gap: vars.spacing["2xl"],
    },
    [breakpoints["2k"]]: {
      gap: vars.spacing["3xl"],
    },
  },
});

const HEADING_LEADING = "0.8";

const headingSize = {
  lg: vars.fontSize["6xl"],
  xl: vars.fontSize["7xl"],
  "2k": "7.25rem",
} as const;

export const welcomeHeadingLineHeight = {
  lg: `calc(${headingSize.xl} * ${HEADING_LEADING})`,
  "2k": `calc(${headingSize["2k"]} * ${HEADING_LEADING})`,
} as const;

const headingBloom = `
  0 0 42px color-mix(in srgb, ${vars.colors.primary} 20%, transparent),
  0 0 82px color-mix(in srgb, ${vars.colors.secondary} 20%, transparent)
`;

const baselineInLineBox = "calc(0.5lh + 0.356em)";

const baselines = (color: string) =>
  `linear-gradient(to bottom, transparent calc(${baselineInLineBox} - 1px), ${color} calc(${baselineInLineBox} - 1px), ${color} ${baselineInLineBox}, transparent ${baselineInLineBox})`;

const headingSpecLayer = {
  content: "",
  position: "absolute",
  inset: 0,
  zIndex: -1,
  pointerEvents: "none",
  backgroundSize: "100% 1lh",
} as const;

export const welcomeHeadingBlockStyles = style({
  position: "relative",
});

export const welcomeHeadingNoteStyles = style({
  top: 0,
  right: 0,
  vars: { [specNoteDelay]: "1000ms" },
});

export const welcomeHeadingNowrapStyles = style({
  whiteSpace: "nowrap",
});

export const welcomeHeadingStyles = style({
  position: "relative",
  fontFeatureSettings: '"liga" 1, "clig" 1',
  fontStyle: "italic",
  ...weight(vars.fontWeight.bold),
  fontSize: vars.fontSize["4xl"],
  letterSpacing: "-0.035em",
  lineHeight: "0.9",
  maxWidth: "11em",
  textShadow: headingBloom,
  animation: settle("700ms", "0ms"),

  selectors: {
    "&::selection": {
      backgroundColor: vars.colors.primary,
      color: vars.colors.foreground,
      textShadow: "none",
    },
    '[data-text-selected="true"] &': {
      textShadow: "none",
    },
  },

  "@media": {
    [breakpoints.sm]: {
      fontSize: vars.fontSize["5xl"],
    },
    [breakpoints.md]: {
      fontSize: vars.fontSize["6xl"],
      letterSpacing: "-0.04em",
      lineHeight: "0.9",
    },
    [breakpoints.lg]: {
      fontSize: headingSize.lg,
      letterSpacing: "-0.045em",
      lineHeight: HEADING_LEADING,
    },
    [breakpoints.xl]: {
      fontSize: headingSize.xl,
    },
    [breakpoints["2k"]]: {
      fontSize: headingSize["2k"],
    },
    [reducedMotion]: {
      animation: "none",
    },
    [heroSpecRulesMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &::after`]: {
          ...headingSpecLayer,
          backgroundImage: baselines(specInk.mint),
          opacity: `calc((0.14 + 0.41 * ${specLift}) * ${specDim})`,
          transition: specTransition,
        },
        [heroSpecLit.heading.replaceAll("&", "&::before")]: {
          ...headingSpecLayer,
          backgroundImage: baselines(specInk.mint),
          maskImage: "linear-gradient(100deg, transparent, #000 50%, transparent)",
          maskSize: `${specSweepWindow} 100%`,
          maskRepeat: "no-repeat",
          maskPosition: `-${specSweepWindow} 0`,
        },
      },
    },
    [heroSpecRulesMotionMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &::after`]: {
          animation: `${specDrawX} 900ms ${motion.easing.signature} 500ms backwards`,
        },
        [heroSpecLit.heading.replaceAll("&", "&::before")]: {
          animation: `${specSweepMask} 900ms ${motion.easing.signature} both`,
        },
      },
    },
  },
});

const leadMeasure = { base: "40rem", lg: "32rem", xl: "40rem", "2k": "42rem" } as const;

const leadSpecLayer = {
  content: "",
  position: "absolute",
  pointerEvents: "none",
  color: specInk.line,
  opacity: `calc((0.18 + 0.42 * ${specLift}) * ${specDim})`,
  transition: specTransition,
} as const;

const leadMeasureGap = "0.75rem";

export const welcomeDescriptionBlockStyles = style({
  position: "relative",
  maxWidth: leadMeasure.base,

  "@media": {
    [breakpoints.lg]: {
      maxWidth: leadMeasure.lg,
    },
    [breakpoints.xl]: {
      maxWidth: leadMeasure.xl,
    },
    [breakpoints["2k"]]: {
      maxWidth: leadMeasure["2k"],
    },
    [breakpoints.md]: {
      selectors: {
        [`${heroSpecOnSelector} &::before`]: {
          ...leadSpecLayer,
          right: `calc(100% + ${vars.spacing.sm})`,
          top: 0,
          bottom: 0,
          width: "7px",
          borderBlock: "1px solid currentColor",
          background: "linear-gradient(currentColor, currentColor) center / 1px 100% no-repeat",
        },
      },
    },
    [heroSpecRulesMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &::after`]: {
          ...leadSpecLayer,
          insetInline: 0,
          top: `calc(100% + ${leadMeasureGap})`,
          height: "7px",
          borderInline: "1px solid currentColor",
          background: "linear-gradient(currentColor, currentColor) center / 100% 1px no-repeat",
        },
      },
    },
    [heroSpecRulesMotionMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &::before`]: {
          animation: `${specDrawY} 700ms ${motion.easing.signature} 1100ms backwards`,
        },
        [`${heroSpecOnSelector} &::after`]: {
          animation: `${specDrawX} 800ms ${motion.easing.signature} 1250ms backwards`,
        },
      },
    },
  },
});

export const welcomeDescriptionNoteStyles = style({
  right: 0,
  top: `calc(100% + ${leadMeasureGap} + 0.875rem)`,
  vars: { [specNoteDelay]: "1600ms" },
});

export const welcomeDescriptionStyles = style({
  fontSize: vars.fontSize.xl,
  maxWidth: leadMeasure.base,
  lineHeight: vars.lineHeight.snug,
  zIndex: 1,
  position: "relative",
  animation: settle("600ms", "120ms"),

  "@media": {
    [breakpoints.md]: {
      fontSize: vars.fontSize["2xl"],
    },
    [breakpoints.lg]: {
      maxWidth: leadMeasure.lg,
    },
    [breakpoints.xl]: {
      maxWidth: leadMeasure.xl,
    },
    [breakpoints["2k"]]: {
      maxWidth: leadMeasure["2k"],
      fontSize: vars.fontSize["3xl"],
    },
    [reducedMotion]: {
      animation: "none",
    },
    [heroSpecRulesMotionMedia]: {
      selectors: {
        [heroSpecLit.lead.replaceAll("&", "&::after")]: {
          content: "",
          position: "absolute",
          insetInline: 0,
          top: `calc(100% + ${leadMeasureGap} + 3px)`,
          height: "1px",
          pointerEvents: "none",
          backgroundImage: `linear-gradient(90deg, transparent, ${specInk.line}, transparent)`,
          backgroundSize: `${specSweepWindow} 100%`,
          backgroundRepeat: "no-repeat",
          animation: `${specSweepBackground} 800ms ${motion.easing.signature} both`,
        },
      },
    },
  },
});

const welcomeDescriptionCursorKeyframes = keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0 },
  "100%": { opacity: 1 },
});

export const welcomeDescriptionCursorStyles = style({
  animation: `${welcomeDescriptionCursorKeyframes} 800ms steps(1) infinite`,
  selectors: {
    '[data-anim-disabled="true"] &': { animationPlayState: "paused" },
  },
});

export const welcomeLinkStyles = style({
  color: vars.colors.primary,
  textDecoration: "underline",
  textDecorationThickness: "0.06em",
  textUnderlineOffset: "0.18em",

  selectors: {
    "&:focus-visible": {
      outlineColor: vars.colors.primary,
    },
  },
});

export const welcomeActionsStyles = style({
  position: "relative",
  alignSelf: "flex-start",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: vars.spacing.sm,
  animation: settle("500ms", "240ms"),

  "@media": {
    [reducedMotion]: {
      animation: "none",
    },
  },
});

export const welcomeActionsNoteStyles = style({
  left: `calc(100% + ${vars.spacing.lg})`,
  top: vars.spacing.sm,
  vars: { [specNoteDelay]: "1750ms" },
  selectors: {
    [`${welcomeActionsStyles}:has([data-open="true"]) &`]: {
      opacity: 0,
    },
  },
});

export const welcomeLabsLinkStyles = style({
  display: "inline-flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  minHeight: "2.75rem",
  fontFamily: vars.fontFamily.doto,
  fontSize: vars.fontSize.base,
  ...weight(vars.fontWeight.extrabold),
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: vars.colors.background,
  textDecoration: "none",
  borderRadius: vars.radius.sm,
  transition: `color ${motion.duration.fast} ${motion.easing.out}, transform ${motion.duration.fast} ${motion.easing.signature}`,

  selectors: {
    "&:hover": {
      color: vars.colors.primary,
    },
    "&:active": {
      transform: motion.press,
    },
    "&:focus-visible": {
      color: vars.colors.primary,
      outlineColor: vars.colors.primary,
      outlineOffset: vars.spacing.xs,
    },
  },

  "@media": {
    [breakpoints.md]: {
      fontSize: vars.fontSize.lg,
    },
    [breakpoints["2k"]]: {
      fontSize: vars.fontSize.xl,
    },
  },
});
