import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { dotoLabel, promptColor, sheetPx } from "../../cv-sheet-metrics";

export const header = style({
  display: "grid",
  gridTemplateColumns: `${sheetPx(92)} minmax(0, 1fr) ${sheetPx(252)}`,
  columnGap: sheetPx(22),
  alignItems: "start",
});

export const logo = style({
  display: "block",
  width: "100%",
  height: "auto",
  marginTop: sheetPx(4),
  color: vars.colors.foreground,
});

export const identity = style({
  display: "flex",
  flexDirection: "column",
  gap: sheetPx(4),
});

export const name = style({
  margin: 0,
  fontSize: sheetPx(32.5),
  ...weight(700),
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
});

export const tagline = style({
  margin: 0,
  fontSize: sheetPx(16.25),
  lineHeight: 1.3,
});

export const lead = style({
  margin: `${sheetPx(6)} 0 0`,
  fontSize: sheetPx(14.08),
  lineHeight: 1.38,
  textWrap: "pretty",
});

export const prompt = style({
  display: "inline-block",
  width: sheetPx(13),
  height: sheetPx(10),
  marginRight: sheetPx(6),
  fill: promptColor,
});

export const cursor = style({
  display: "inline-block",
  width: "0.5em",
  height: "1em",
  marginLeft: sheetPx(3),
  verticalAlign: "-0.15em",
  backgroundColor: promptColor,
});

export const readout = style({
  display: "flex",
  flexDirection: "column",
});

export const user = style({
  margin: 0,
  fontFamily: vars.fontFamily.doto,
  ...weight(900),
  fontSize: sheetPx(13),
  lineHeight: sheetPx(18),
  letterSpacing: "0.04em",
});

export const at = style({
  color: vars.colors.mutedForeground,
});

export const underline = style({
  width: sheetPx(14 * 8.2),
  height: sheetPx(12),
  marginBottom: sheetPx(2),
  backgroundImage: `radial-gradient(circle, ${vars.colors.mutedForeground} 0 ${sheetPx(0.9)}, transparent ${sheetPx(1.05)})`,
  backgroundSize: `${sheetPx(2.9)} 100%`,
  backgroundRepeat: "repeat-x",
});

export const list = style({
  margin: 0,
});

export const row = style({
  display: "grid",
  gridTemplateColumns: `${sheetPx(70)} minmax(0, 1fr)`,
  alignItems: "baseline",
  whiteSpace: "nowrap",
});

export const key = style({
  ...dotoLabel,
  color: vars.colors.foreground,
});

export const value = style({
  margin: 0,
  minWidth: 0,
});

export const link = style({
  color: "inherit",
  textDecoration: "none",
  ":hover": { textDecoration: "underline", textUnderlineOffset: sheetPx(3) },
});
