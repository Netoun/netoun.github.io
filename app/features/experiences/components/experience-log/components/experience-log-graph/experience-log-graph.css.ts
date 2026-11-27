import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { createVar, globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import {
  geometry,
  laneBottomVar,
  laneColors,
  laneTopVar,
  nodeLine,
  railColor,
} from "../../experience-log.css";

export const alongVar = createVar();
const sizeVar = createVar();

const along = (t: string) =>
  `color-mix(in oklab, ${laneTopVar} calc((1 - ${t}) * 100%), ${laneBottomVar})`;

const cell = `calc(${geometry.glyph} * 0.6)`;

export const graphStyle = style({
  position: "relative",
  alignSelf: "stretch",
  lineHeight: geometry.line,
});

export const columnsStyle = style({
  position: "absolute",
  inset: 0,
  display: "flex",
  overflow: "hidden",
  fontFamily: vars.fontFamily.doto,
  ...weight(vars.fontWeight.extrabold),
  fontSize: geometry.glyph,
  lineHeight: geometry.line,
  letterSpacing: 0,
  textAlign: "center",
  whiteSpace: "pre",
  userSelect: "none",
  WebkitFontSmoothing: "auto",
});

export const columnStyle = style({
  display: "flex",
  flexDirection: "column",
  width: cell,
  minHeight: 0,
});

const tones = {
  rail: { color: railColor },
  wait: { color: `color-mix(in srgb, ${railColor} 60%, transparent)` },
  lit: { color: laneTopVar },
  deep: { color: laneBottomVar },
  fork: { color: `color-mix(in oklab, ${laneBottomVar} 60%, ${railColor})` },
  mergeIn: { color: `color-mix(in oklab, ${railColor} 40%, ${laneTopVar})` },
  frontend: { color: laneColors.frontend },
  backend: { color: laneColors.backend },
  creative: { color: laneColors.creative },
  systems: { color: laneColors.systems },
  lane: { color: along(alongVar) },
};

export type GlyphTone = keyof typeof tones;

export const glyphStyle = recipe({
  base: { display: "block", height: geometry.line, flexShrink: 0 },
  variants: { tone: tones },
});

export const runStyle = recipe({
  base: { display: "block", flex: 1, minHeight: 0, overflow: "hidden" },
  variants: { tone: tones },
});

export const pingStyle = style({
  vars: { [sizeVar]: `calc(${geometry.glyph} * 0.8)` },
  position: "absolute",
  width: sizeVar,
  height: sizeVar,
  left: `calc(${cell} * 2.5 - ${sizeVar} / 2)`,
  top: `calc(${nodeLine} - ${sizeVar} / 2)`,
  borderRadius: vars.radius.full,
  backgroundColor: `color-mix(in srgb, ${vars.colors.primary} 70%, transparent)`,
  animation: "log-ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite",
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      animation: "none",
      opacity: 0,
    },
  },
});

globalStyle(`[data-anim-disabled="true"] ${pingStyle}`, {
  animation: "none",
  opacity: 0,
});
