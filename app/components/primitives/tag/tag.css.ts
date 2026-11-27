import { vars } from "@styles/theme.css";
import { recipe } from "@vanilla-extract/recipes";
import { weight } from "@styles/weight";

export type TagColor = "frontend" | "backend" | "creative" | "systems" | "default";
export type TagSize = "small" | "medium" | "large";

export const tagStyle = recipe({
  base: {
    fontFamily: vars.fontFamily.doto,
    letterSpacing: "0.08em",
    borderRadius: vars.radius.full,
    ...weight(800),
  },
  variants: {
    color: {
      frontend: {
        backgroundColor: `color-mix(in srgb, ${vars.colors.secondary} 18%, transparent)`,
        color: vars.colors.foreground,
      },
      backend: {
        backgroundColor: `color-mix(in srgb, ${vars.colors.tertiary} 18%, transparent)`,
        color: vars.colors.foreground,
      },
      creative: {
        backgroundColor: `color-mix(in srgb, ${vars.colors.primary} 18%, transparent)`,
        color: vars.colors.foreground,
      },
      systems: {
        backgroundColor: `color-mix(in srgb, ${vars.colors.azure} 18%, transparent)`,
        color: vars.colors.foreground,
      },
      default: {
        backgroundColor: `color-mix(in srgb, ${vars.colors.foreground} 8%, transparent)`,
        color: vars.colors.foreground,
      },
    },
    size: {
      small: {
        fontSize: vars.fontSize.xs,
        padding: `calc(${vars.spacing.xs} * 0.5) calc(${vars.spacing.sm} * 0.75)`,
      },
      medium: {
        fontSize: vars.fontSize["xs"],
        padding: `calc(${vars.spacing.xs} * 0.75) calc(${vars.spacing.sm} * 1.25)`,
      },
      large: {
        fontSize: vars.fontSize.sm,
        padding: `${vars.spacing.xs} calc(${vars.spacing.sm} * 1.5)`,
      },
    },
  },
  defaultVariants: {
    size: "small",
  },
});

export const tagMarkStyle = recipe({
  base: {
    marginRight: "0.35em",
  },
  variants: {
    color: {
      frontend: {
        color: `color-mix(in oklab, ${vars.colors.secondary} 70%, ${vars.colors.foreground})`,
      },
      backend: { color: vars.colors.tertiary },
      creative: {
        color: `color-mix(in oklab, ${vars.colors.primary} 70%, ${vars.colors.foreground})`,
      },
      systems: {
        color: `color-mix(in oklab, ${vars.colors.azure} 70%, ${vars.colors.foreground})`,
      },
      default: { color: vars.colors.mutedForeground },
    },
  },
});
