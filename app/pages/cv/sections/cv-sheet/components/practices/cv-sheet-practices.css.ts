import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { laneColors } from "@/features/experiences/components/experience-log/experience-log.css";
import { LINE_HEIGHT, sheetPx } from "../../cv-sheet-metrics";

export const list = style({
  display: "flex",
  flexDirection: "column",
  gap: sheetPx(6),
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const practice = style({
  display: "grid",
  gridTemplateColumns: `${sheetPx(16)} minmax(0, 1fr)`,
});

export const check = style({
  width: sheetPx(9),
  height: LINE_HEIGHT,
  fill: laneColors.frontend,
});

export const title = style({
  margin: 0,
  fontSize: "inherit",
  ...weight(600),
  lineHeight: "inherit",
});

export const tools = style({
  margin: 0,
  color: vars.colors.mutedForeground,
});
