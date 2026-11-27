import { style, styleVariants } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { laneColors } from "@/features/experiences/components/experience-log/experience-log.css";
import { sheetPx } from "../../cv-sheet-metrics";

export const tools = style({
  display: "flex",
  flexWrap: "wrap",
  columnGap: sheetPx(10),
  margin: 0,
  padding: 0,
  listStyle: "none",
  color: vars.colors.mutedForeground,
});

export const tool = style({
  display: "inline-flex",
  alignItems: "center",
  gap: sheetPx(4),
});

const tick = style({
  flexShrink: 0,
  width: sheetPx(6),
  height: sheetPx(6),
  borderRadius: vars.radius.full,
});

export const ticks = styleVariants(
  { ...laneColors, tooling: vars.colors.mutedForeground },
  (color) => [tick, { backgroundColor: color }],
);
