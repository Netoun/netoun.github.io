import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

export const shellStyle = style({
  display: "flex",
  flexDirection: "column",
  minHeight: "100svh",
});

export const mainStyle = style({
  flex: 1,
  paddingBottom: vars.spacing.xl,
});
