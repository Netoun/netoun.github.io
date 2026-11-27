import { keyframes, style } from "@vanilla-extract/css";
import { buttonRecipe } from "@/components/primitives/button/button.css";
import { breakpoints } from "@/styles/responsive.css";
import { vars } from "@/styles/theme.css";
import {
  heroColumnGutter,
  heroLaptopAspect,
  heroPanelPadding,
  heroPanelPaddingBottom,
  heroPanelPaddingTop,
  heroSideBySide2kMedia,
  heroSideBySideMedia,
  heroSideBySideXlMedia,
  heroStackedLaptopWidth,
} from "./welcome-hero-layout.css";
import { weight } from "@styles/weight";

export const welcomeSectionStyles = style({
  position: "relative",
  flex: 1,
  display: "flex",
  vars: { [vars.colors.ring]: vars.colors.primary },
});

const stackedLaptopReserve = (laptopWidth: string) =>
  `calc(${laptopWidth} * ${heroLaptopAspect} + ${vars.spacing.lg})`;

export const welcomeContainerStyle = style({
  position: "relative",
  zIndex: 10,
  flex: 1,
  display: "flex",
  overflow: "hidden",
  borderRadius: vars.radius.md,
  width: "100%",
  backgroundColor: `color-mix(in srgb, ${vars.colors.foreground} 98%, ${vars.colors.accent})`,
  backgroundSize: "calc(0.5rem - 1px) calc(0.5rem - 1px)",
  backgroundPosition: "-5px -5px",
  padding: vars.spacing.md,
  paddingTop: heroPanelPaddingTop.base,
  paddingBottom: stackedLaptopReserve(heroStackedLaptopWidth.base),
  boxShadow: `
    inset 0 0 200px color-mix(in srgb, ${vars.colors.foreground} 80%, transparent),
    inset 0 0 40px color-mix(in srgb, ${vars.colors.foreground} 60%, transparent)
  `,
  contain: "layout style paint",

  ":after": {
    content: "",
    position: "absolute",
    inset: 0,
    zIndex: 10,
    opacity: 0.2,
    backgroundImage: `
            radial-gradient(at 0% 10%, ${vars.colors.foreground} 0, transparent 50%),
            radial-gradient(at 0% 1%, ${vars.colors.foreground} 0, transparent 50%);
        `,
  },

  "@media": {
    [breakpoints.md]: {
      borderRadius: vars.radius.xl,
      paddingInline: `calc(${heroColumnGutter} + ${heroPanelPadding.md})`,
      paddingBottom: stackedLaptopReserve(heroStackedLaptopWidth.md),
    },
    [breakpoints.lg]: {
      paddingTop: heroPanelPaddingTop.lg,
      paddingInline: `calc(${heroColumnGutter} + ${heroPanelPadding.lg})`,
    },
    [heroSideBySideMedia]: {
      paddingBottom: heroPanelPaddingBottom.sideBySide,
    },
    [heroSideBySideXlMedia]: {
      paddingBottom: heroPanelPaddingBottom.xl,
    },
    [heroSideBySide2kMedia]: {
      paddingTop: heroPanelPaddingTop.sideBySide2k,
      paddingBottom: heroPanelPaddingBottom["2k"],
    },
  },
});

export const welcomeButtonGlow = "glowXl" satisfies keyof typeof vars.boxShadow;

export const welcomeButtonStyles = style([
  buttonRecipe({
    variant: "secondary",
    size: "large",
  }),
  {
    textTransform: "uppercase",
    fontFamily: vars.fontFamily.doto,
    maxWidth: "300px",
    fontSize: vars.fontSize.xl,
    ...weight("900"),

    marginTop: vars.spacing.sm,
    boxShadow: vars.boxShadow[welcomeButtonGlow],
    ":hover": {
      backgroundColor: vars.colors.card,
    },

    ":focus-visible": {
      outlineColor: vars.colors.primary,
    },

    "@media": {
      [breakpoints.md]: {
        fontSize: vars.fontSize["2xl"],
      },
      [breakpoints["2k"]]: {
        maxWidth: "360px",
        fontSize: vars.fontSize["3xl"],
      },
    },
  },
]);

const welcomeButtonArrowKeyframes = keyframes({
  "0%": {
    transform: "translateX(2px)",
  },
  "50%": {
    color: vars.colors.primary,
    transform: "translateX(-1px)",
  },
  "100%": {
    transform: "translateX(2px)",
  },
});

export const welcomeButtonArrowStyles = style({
  display: "inline-flex",
  marginLeft: vars.spacing.xs,
  transition: "color 200ms ease-in-out",
  selectors: {
    [`${welcomeButtonStyles}:hover &`]: {
      animation: `${welcomeButtonArrowKeyframes} 800ms ease-in-out infinite`,
    },
  },
});

export const welcomeButtonLabelStyles = style({});
