import { vars } from "@styles/theme.css";
import { style } from "@vanilla-extract/css";
import { breakpoints } from "@/styles/responsive.css";

export const containerColumn = {
  base: { maxWidth: "100%", padding: vars.spacing.md },
  sm: { maxWidth: "100%", padding: vars.spacing.lg },
  md: { maxWidth: "768px", padding: vars.spacing.xl },
  lg: { maxWidth: "1024px", padding: vars.spacing["2xl"] },
  xl: { maxWidth: "1280px", padding: vars.spacing["2xl"] },
  "2k": { maxWidth: "1440px", padding: vars.spacing["3xl"] },
} as const;

export const containerStyle = style({
  maxWidth: containerColumn.base.maxWidth,
  margin: "0 auto",
  padding: `0 ${containerColumn.base.padding}`,

  "@media": {
    [breakpoints.sm]: {
      maxWidth: containerColumn.sm.maxWidth,
      padding: `0 ${containerColumn.sm.padding}`,
    },
    [breakpoints.md]: {
      maxWidth: containerColumn.md.maxWidth,
      padding: `0 ${containerColumn.md.padding}`,
    },
    [breakpoints.lg]: {
      maxWidth: containerColumn.lg.maxWidth,
      padding: `0 ${containerColumn.lg.padding}`,
    },
    [breakpoints.xl]: {
      maxWidth: containerColumn.xl.maxWidth,
      padding: `0 ${containerColumn.xl.padding}`,
    },
    [breakpoints["2k"]]: {
      maxWidth: containerColumn["2k"].maxWidth,
      padding: `0 ${containerColumn["2k"].padding}`,
    },
  },
});
