import { breakpoints } from "@styles/responsive.css";
import { vars } from "@styles/theme.css";
import { style } from "@vanilla-extract/css";

export const headerRowStyle = style({
  display: "grid",
  "@media": {
    [breakpoints.xl]: {
      gridTemplateColumns: "minmax(0, 1fr) auto",
      columnGap: vars.spacing["2xl"],
      alignItems: "end",
    },
  },
});

export const asideStyle = style({
  minWidth: 0,
  marginBottom: vars.spacing.xl,
});
