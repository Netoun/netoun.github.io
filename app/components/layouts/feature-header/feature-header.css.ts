import { breakpoints } from "@styles/responsive.css";
import { vars } from "@styles/theme.css";
import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { weight } from "@styles/weight";

const ACCENT_MAP = {
  primary: vars.colors.primary,
  secondary: vars.colors.secondary,
  tertiary: vars.colors.tertiary,
} as const;

export const containerStyle = recipe({
  base: {
    willChange: "transform, opacity",
    contain: "layout paint",
  },
  variants: {
    variant: {
      section: {
        marginBottom: vars.spacing["xl"],
      },
      page: {
        marginBottom: vars.spacing["2xl"],
      },
    },
  },
  defaultVariants: {
    variant: "section",
  },
});

export const titleStyle = recipe({
  base: {
    color: vars.colors.foreground,
    marginBottom: vars.spacing.sm,
    lineHeight: vars.lineHeight.tight,
  },
  variants: {
    size: {
      sm: {
        fontSize: vars.fontSize["2xl"],
        "@media": { [breakpoints.md]: { fontSize: vars.fontSize["3xl"] } },
      },
      md: {
        fontSize: vars.fontSize["3xl"],
        "@media": { [breakpoints.md]: { fontSize: vars.fontSize["4xl"] } },
      },
      lg: {
        fontSize: vars.fontSize["4xl"],
        "@media": { [breakpoints.md]: { fontSize: vars.fontSize["5xl"] } },
      },
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

export const prefixStyle = recipe({
  base: {
    marginRight: vars.spacing.sm,
  },
  variants: {
    variant: {
      primary: {
        color: `color-mix(in srgb, ${ACCENT_MAP.primary} 50%, ${vars.colors.foreground})`,
      },
      secondary: {
        color: `color-mix(in srgb, ${ACCENT_MAP.secondary} 50%, ${vars.colors.foreground})`,
      },
      tertiary: {
        color: `color-mix(in srgb, ${ACCENT_MAP.tertiary} 50%, ${vars.colors.foreground})`,
      },
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export const descriptionStyle = style({
  fontFamily: vars.fontFamily.doto,
  fontSize: vars.fontSize.sm,
  ...weight(800),
  color: vars.colors.mutedForeground,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
});

export const indexStyle = style({
  display: "block",
  fontFamily: vars.fontFamily.doto,
  fontSize: vars.fontSize.sm,
  ...weight(800),
  color: vars.colors.mutedForeground,
  letterSpacing: "0.14em",
  marginBottom: vars.spacing.xs,
});
