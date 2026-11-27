import { keyframes, style } from "@vanilla-extract/css";
import { motion } from "@/styles/motion.css";
import { vars } from "@/styles/theme.css";
import { welcomeHeadingLineHeight } from "../welcome-hero-section-content/welcome-hero-section-content.css";
import {
  heroColumnGutter,
  heroHeaderBottom,
  heroPanelPadding,
  heroPanelPaddingTop,
  heroSideBySide2kMedia,
} from "../../welcome-hero-layout.css";
import {
  heroSpecActive,
  heroSpecMedia,
  heroSpecMotionMedia,
  heroSpecOnSelector,
  specDim,
  specDrawX,
  specFadeIn,
  specInk,
  specLift,
  specRise,
  specTransition,
  specType,
} from "../../welcome-hero-spec.css";

const noMotion = "(prefers-reduced-motion: no-preference)";

export const welcomeHeroSpecOverlayStyles = style({
  position: "absolute",
  inset: 0,
  zIndex: 15,
  overflow: "hidden",
  pointerEvents: "none",
  containerType: "size",
});

export const welcomeHeroSpecGridStyles = style({
  position: "absolute",
  inset: `${heroHeaderBottom} 0 0 0`,
  backgroundImage: `radial-gradient(circle, color-mix(in srgb, ${specInk.line} 10%, transparent) 0.75px, transparent 1.25px)`,
  backgroundSize: "16px 16px",
  backgroundPosition: "8px 8px",
  transition: `opacity 400ms ${motion.easing.out}`,
  "@media": {
    [heroSpecMedia]: {
      selectors: {
        [heroSpecActive]: { opacity: 0.5 },
      },
    },
    [noMotion]: {
      animation: `${specFadeIn} 1400ms ${motion.easing.out} 100ms backwards`,
    },
  },
});

const scan = keyframes({
  "0%": { translate: "0 0", opacity: 0 },
  "6%": { opacity: 1 },
  "100%": { translate: `0 calc(100cqh - ${heroHeaderBottom})`, opacity: 0 },
});

export const welcomeHeroSpecScanlineStyles = style({
  display: "none",
  position: "absolute",
  top: heroHeaderBottom,
  insetInline: 0,
  height: "1px",
  opacity: 0,
  background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${specInk.mint} 55%, transparent) 20% 80%, transparent)`,
  boxShadow: `0 0 12px color-mix(in srgb, ${specInk.mint} 50%, transparent)`,
  "@media": {
    [heroSpecMotionMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &`]: {
          display: "block",
          animation: `${scan} 1800ms ${motion.easing.signature} 150ms both`,
        },
      },
    },
  },
});

const textColumnStart = `calc(${heroColumnGutter} + ${heroPanelPadding.lg})`;

export const welcomeHeroSpecGutterStyles = style({
  position: "absolute",
  left: 0,
  width: textColumnStart,
  top: `calc(${heroPanelPaddingTop.lg} + ${welcomeHeadingLineHeight.lg} * 0.5 - 3px)`,
  height: "7px",
  "@media": {
    [heroSideBySide2kMedia]: {
      top: `calc(${heroPanelPaddingTop.sideBySide2k} + ${welcomeHeadingLineHeight["2k"]} * 0.5 - 3px)`,
    },
  },
});

export const welcomeHeroSpecGutterRuleStyles = style({
  position: "absolute",
  inset: `0 ${vars.spacing.md} 0 ${vars.spacing.md}`,
  borderInline: `1px solid ${specInk.line}`,
  background: `linear-gradient(${specInk.line}, ${specInk.line}) center / 100% 1px no-repeat`,
  opacity: `calc((0.35 + 0.35 * ${specLift}) * ${specDim})`,
  transition: specTransition,
  "@media": {
    [heroSpecMotionMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &`]: {
          animation: `${specDrawX} 800ms ${motion.easing.signature} 300ms backwards`,
        },
      },
    },
  },
});

export const welcomeHeroSpecGutterLabelStyles = style({
  position: "absolute",
  left: vars.spacing.md,
  bottom: "calc(100% + 0.375rem)",
  fontFamily: vars.fontFamily.mono,
  fontSize: specType.note,
  lineHeight: 1,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
  color: specInk.line,
  opacity: `calc((0.55 + 0.4 * ${specLift}) * ${specDim})`,
  transition: specTransition,
  "@media": {
    [heroSpecMotionMedia]: {
      selectors: {
        [`${heroSpecOnSelector} &`]: {
          animation: `${specRise} 400ms ${motion.easing.out} 350ms backwards`,
        },
      },
    },
  },
});
