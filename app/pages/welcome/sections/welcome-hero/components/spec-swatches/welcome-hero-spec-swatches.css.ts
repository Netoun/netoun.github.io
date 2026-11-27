import { globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { motion } from "@/styles/motion.css";
import { vars } from "@/styles/theme.css";
import { HERO_SPEC_SWATCHES } from "../../welcome-hero-spec-data";
import { breakpoints } from "@/styles/responsive.css";
import {
  heroBaselineInset,
  heroPanelPaddingBottom,
  heroSideBySide2kMedia,
  heroSideBySideMedia,
  heroSideBySideXlMedia,
} from "../../welcome-hero-layout.css";
import {
  heroSpecOnSelector,
  heroSpecRulesMotionMedia,
  specInk,
  specRise,
  specType,
} from "../../welcome-hero-spec.css";

const SWATCH_START_MS = 2000;
const SWATCH_STAGGER_MS = 90;

export const welcomeHeroSpecSwatchesStyles = style({
  display: "none",
  maxWidth: "22rem",
  gridTemplateColumns: "repeat(2, max-content)",
  gap: `${vars.spacing.sm} 1.25rem`,
  fontFamily: vars.fontFamily.mono,
  fontSize: specType.swatch,
  lineHeight: 1.1,
  whiteSpace: "nowrap",
  pointerEvents: "none",
  userSelect: "none",
  selectors: {
    [`${heroSpecOnSelector} &`]: { display: "grid" },
  },
  "@media": {
    [breakpoints.sm]: {
      gridTemplateColumns: "repeat(auto-fit, minmax(min(10.25rem, 100%), max-content))",
    },
    [heroSideBySideMedia]: {
      position: "absolute",
      left: 0,
      bottom: `calc(${vars.spacing.sm} - ${heroPanelPaddingBottom.sideBySide})`,
    },
    [heroSideBySideXlMedia]: {
      bottom: `calc(${heroBaselineInset.xl} - ${heroPanelPaddingBottom.xl})`,
    },
    [heroSideBySide2kMedia]: {
      bottom: `calc(${heroBaselineInset["2k"]} - ${heroPanelPaddingBottom["2k"]})`,
    },
  },
});

export const welcomeHeroSpecSwatchStyles = style({
  display: "flex",
  alignItems: "center",
  gap: "0.4375rem",
  "@media": {
    [heroSpecRulesMotionMedia]: {
      selectors: Object.fromEntries(
        HERO_SPEC_SWATCHES.map((_, index) => [
          `${heroSpecOnSelector} &:nth-child(${index + 1})`,
          {
            animation: `${specRise} 450ms ${motion.easing.signature} ${SWATCH_START_MS + index * SWATCH_STAGGER_MS}ms backwards`,
          },
        ]),
      ),
    },
  },
});

export const welcomeHeroSpecSwatchChipStyles = styleVariants(
  Object.fromEntries(HERO_SPEC_SWATCHES.map(({ token }) => [token, token])),
  (token) => ({
    flexShrink: 0,
    width: "8px",
    height: "8px",
    borderRadius: "2px",
    background: vars.colors[token],
    boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${specInk.line} 15%, transparent)`,
  }),
);

export const welcomeHeroSpecSwatchTextStyles = style({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  color: `color-mix(in srgb, ${specInk.line} 50%, transparent)`,
});

globalStyle(`${welcomeHeroSpecSwatchTextStyles} > :first-child`, {
  color: `color-mix(in srgb, ${specInk.line} 65%, transparent)`,
});

globalStyle(`${welcomeHeroSpecSwatchTextStyles} > :last-child`, {
  display: "none",
  "@media": {
    [breakpoints.sm]: { display: "inline" },
  },
});
