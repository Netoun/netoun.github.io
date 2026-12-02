import { style, styleVariants } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { laneColors } from "@/features/experiences/components/experience-log/experience-log.css";
import { dotoLabel, sheetPx } from "../../cv-sheet-metrics";

export const grid = style({
  flexGrow: 1,
  display: "grid",
  alignContent: "space-between",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: `${sheetPx(14)} ${sheetPx(16)}`,
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const process = style({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  paddingTop: sheetPx(9),
  borderTop: `1px solid ${vars.colors.cardBorder}`,
});

export const head = style({
  display: "flex",
  alignItems: "baseline",
  gap: sheetPx(8),
});

export const title = style({
  flexGrow: 1,
  minWidth: 0,
  margin: 0,
  fontSize: sheetPx(14.6),
  ...weight(600),
  lineHeight: "inherit",
});

export const status = style({
  ...dotoLabel,
  flexShrink: 0,
  display: "inline-flex",
  alignItems: "center",
  gap: sheetPx(5),
  letterSpacing: "0.08em",
});

const led = style({
  width: sheetPx(6),
  height: sheetPx(6),
  borderRadius: vars.radius.full,
});

export const leds = styleVariants(
  { live: laneColors.frontend, source: laneColors.backend },
  (color) => [led, { backgroundColor: color }],
);

export const text = style({
  margin: 0,
  textWrap: "pretty",
});

export const foot = style({
  margin: `${sheetPx(4)} 0 0`,
  color: vars.colors.mutedForeground,
});

export const address = style({
  minWidth: 0,
  color: "inherit",
  textDecoration: "none",
  overflowWrap: "anywhere",
  ":hover": { textDecoration: "underline", textUnderlineOffset: sheetPx(3) },
});
