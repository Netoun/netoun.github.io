import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { dotoLabel, sheetPx } from "../../cv-sheet-metrics";

export const status = style({
  ...dotoLabel,
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: sheetPx(12),
  marginTop: "auto",
  paddingTop: sheetPx(8),
  borderTop: `1px solid ${vars.colors.cardBorder}`,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: vars.colors.mutedForeground,
  fontVariantNumeric: "tabular-nums",
});

export const line = style({
  margin: 0,
});

export const link = style({
  color: "inherit",
  textDecoration: "none",
  ":hover": { textDecoration: "underline", textUnderlineOffset: sheetPx(3) },
});
