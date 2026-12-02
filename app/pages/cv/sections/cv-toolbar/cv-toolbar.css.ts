import { style } from "@vanilla-extract/css";
import { motion } from "@styles/motion.css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";

export const toolbar = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  columnGap: vars.spacing.lg,
  fontFamily: vars.fontFamily.doto,
  fontSize: vars.fontSize.sm,
  ...weight(800),
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  "@media": {
    print: { display: "none" },
  },
});

export const path = style({
  display: "flex",
  alignItems: "center",
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const link = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5em",
  minHeight: "2.75rem",
  color: vars.colors.foreground,
  textDecoration: "none",
  textUnderlineOffset: "0.3em",
  transition: `color ${motion.duration.fast} ${motion.easing.out}`,
  selectors: {
    "&:hover": { textDecoration: "underline" },
  },
});

export const separator = style({
  paddingInline: "0.6em",
  color: vars.colors.mutedForeground,
});

export const actions = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: vars.spacing.lg,
});

// The language being read: underlined like a hovered link, and not a link.
export const active = style({
  textDecoration: "underline",
  textUnderlineOffset: "0.3em",
});

export const current = style({
  color: vars.colors.mutedForeground,
  textTransform: "none",
});
