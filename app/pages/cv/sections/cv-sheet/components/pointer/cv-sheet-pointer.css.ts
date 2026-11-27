import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { sheetPx } from "../../cv-sheet-metrics";

export const pointer = style({
  display: "flex",
  flexDirection: "column",
  gap: sheetPx(8),
});

export const command = style({
  alignSelf: "flex-start",
  display: "inline-flex",
  alignItems: "center",
  gap: sheetPx(7),
  height: sheetPx(28),
  padding: `0 ${sheetPx(12)}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.colors.foreground,
  color: vars.colors.background,
  fontFamily: vars.fontFamily.doto,
  ...weight(900),
  fontSize: sheetPx(12),
  letterSpacing: "0.04em",
  textDecoration: "none",
  whiteSpace: "nowrap",
  vars: { [vars.colors.ring]: vars.colors.primary },
});

export const prompt = style({
  width: sheetPx(13),
  height: sheetPx(10),
  fill: vars.colors.primary,
});

export const cursor = style({
  width: "0.5em",
  height: "1em",
  marginLeft: sheetPx(-3),
  backgroundColor: vars.colors.primary,
});

export const text = style({
  margin: 0,
  textWrap: "pretty",
});
