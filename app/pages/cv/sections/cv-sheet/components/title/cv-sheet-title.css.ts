import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { dotoLabel, promptColor, sheetPx } from "../../cv-sheet-metrics";

export const head = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: sheetPx(12),
});

export const title = style({
  display: "flex",
  alignItems: "baseline",
  gap: sheetPx(6),
  margin: 0,
  fontSize: sheetPx(16.33),
  ...weight(700),
  lineHeight: sheetPx(19.5),
});

export const prompt = style({
  flexShrink: 0,
  width: sheetPx(13),
  height: sheetPx(10),
  fill: promptColor,
});

export const command = style({
  ...dotoLabel,
  letterSpacing: "0.06em",
  color: vars.colors.mutedForeground,
  whiteSpace: "nowrap",
});
