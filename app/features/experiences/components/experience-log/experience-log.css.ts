import { arrival, motion } from "@styles/motion.css";
import { breakpoints } from "@styles/responsive.css";
import { vars } from "@styles/theme.css";
import { createVar, fallbackVar, globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import type { StackDomain } from "../../data/experience-log";
import { weight } from "@styles/weight";

export const machine = {
  fontFamily: vars.fontFamily.doto,
  ...weight(vars.fontWeight.extrabold),
  fontVariantNumeric: "tabular-nums",
} as const;

const COMMAND_STEPS = 24;
const ROW_START = arrival.output;
const ROW_STEP = 55;
const MAX_STAGGERED_ROWS = 24;
const TRACK_LAG = 200;

export const laneVar = createVar();
export const laneTopVar = createVar();
export const laneBottomVar = createVar();
const laneOnInkVar = createVar();
const diffColorVar = createVar();

export const domainAccents: Record<StackDomain, string> = {
  frontend: vars.colors.secondary,
  backend: vars.colors.tertiary,
  creative: vars.colors.primary,
  systems: vars.colors.azure,
};

export const laneColors: Record<StackDomain, string> = {
  frontend: `color-mix(in oklab, ${vars.colors.secondary} 70%, ${vars.colors.foreground})`,
  backend: vars.colors.tertiary,
  creative: `color-mix(in oklab, ${vars.colors.primary} 70%, ${vars.colors.foreground})`,
  systems: `color-mix(in oklab, ${vars.colors.azure} 70%, ${vars.colors.foreground})`,
};

export const laneTops: Record<StackDomain, string> = {
  frontend: `color-mix(in oklab, ${vars.colors.secondary} 88%, ${vars.colors.foreground})`,
  backend: `color-mix(in oklab, ${vars.colors.tertiary} 82%, white)`,
  creative: `color-mix(in oklab, ${vars.colors.primary} 84%, ${vars.colors.foreground})`,
  systems: `color-mix(in oklab, ${vars.colors.azure} 88%, ${vars.colors.foreground})`,
};

export const railColor = `color-mix(in oklab, ${vars.colors.mutedForeground} 78%, ${vars.colors.foreground})`;

export const laneBottoms: Record<StackDomain, string> = {
  frontend: `color-mix(in oklab, ${vars.colors.secondary} 60%, ${railColor})`,
  backend: `color-mix(in oklab, ${vars.colors.tertiary} 66%, ${railColor})`,
  creative: `color-mix(in oklab, ${vars.colors.primary} 58%, ${railColor})`,
  systems: `color-mix(in oklab, ${vars.colors.azure} 62%, ${railColor})`,
};

const laneOnInk: Record<StackDomain, string> = {
  frontend: vars.colors.secondary,
  backend: `color-mix(in oklab, ${vars.colors.tertiary} 55%, ${vars.colors.background})`,
  creative: vars.colors.primary,
  systems: vars.colors.azure,
};

const led = (color: string) =>
  `linear-gradient(180deg, color-mix(in oklab, ${color} 55%, white), ${color} 60%)`;

export const geometry = {
  glyph: createVar(),
  line: createVar(),
  column: createVar(),
  gap: createVar(),
};

export const linesVar = createVar();

export const nodeLine = `calc(${geometry.line} / 2)`;

export const logStyle = style({
  vars: {
    [geometry.glyph]: "22px",
    [geometry.line]: "20px",
    [geometry.column]: `calc(${geometry.glyph} * 1.8 + 4px)`,
    [geometry.gap]: "0.875rem",
  },
  color: vars.colors.foreground,
  "@media": {
    [breakpoints.md]: {
      vars: {
        [geometry.gap]: vars.spacing.md,
      },
    },
    [breakpoints.lg]: {
      vars: {
        [geometry.glyph]: "28px",
        [geometry.line]: "24px",
        [geometry.gap]: vars.spacing.lg,
      },
    },
  },
});

export const commandLineStyle = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: `${vars.spacing.sm} ${vars.spacing.lg}`,
  paddingBottom: vars.spacing.lg,
});

export const terminalStyle = style({
  ...machine,
  margin: 0,
  display: "inline-flex",
  alignItems: "center",
  gap: "0.6em",
  minWidth: 0,
  maxWidth: "100%",
  minHeight: "2.25rem",
  padding: `0 ${vars.spacing.md}`,
  boxSizing: "border-box",
  borderRadius: vars.radius.sm,
  whiteSpace: "nowrap",
  backgroundColor: vars.colors.foreground,
  backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${vars.colors.foreground} 84%, ${vars.colors.background}), ${vars.colors.foreground} 70%)`,
  boxShadow: `inset 0 1px 0 color-mix(in srgb, ${vars.colors.background} 14%, transparent), ${vars.boxShadow.restCard}`,
  color: vars.colors.background,
  fontSize: vars.fontSize.sm,
  letterSpacing: "0.04em",
  "@media": {
    [breakpoints.lg]: {
      minHeight: "2.5rem",
      padding: `0 1.125rem`,
      letterSpacing: "0.05em",
    },
  },
});

export const terminalPromptStyle = style({
  color: vars.colors.primary,
});

export const commandTextStyle = style({
  overflow: "hidden",
});

globalStyle(`[data-reveal="idle"] ${commandTextStyle}`, {
  clipPath: "inset(0 100% 0 0)",
});

globalStyle(`[data-reveal="revealed"] ${commandTextStyle}`, {
  animation: `log-draw ${arrival.commandDuration}ms steps(${COMMAND_STEPS}) ${arrival.commandDelay}ms both`,
});

export const argStyle = recipe({
  base: {
    padding: "0 0.3em",
    borderRadius: vars.radius.xs,
    transition: `background-color ${motion.duration.fast} ${motion.easing.out}`,
  },
  variants: {
    domain: {
      none: {},
      frontend: {
        backgroundColor: `color-mix(in srgb, ${domainAccents.frontend} 36%, transparent)`,
      },
      backend: { backgroundColor: `color-mix(in srgb, ${domainAccents.backend} 55%, transparent)` },
      creative: {
        backgroundColor: `color-mix(in srgb, ${domainAccents.creative} 36%, transparent)`,
      },
      systems: {
        backgroundColor: `color-mix(in srgb, ${domainAccents.systems} 36%, transparent)`,
      },
    },
  },
});

export const cursorStyle = style({
  marginLeft: "0.2em",
  animation: "blink 1s step-end infinite",
  "@media": {
    "(prefers-reduced-motion: reduce)": { animation: "none" },
  },
});

export const terminalCursorStyle = style([
  cursorStyle,
  { marginLeft: "-0.35em", color: vars.colors.primary },
]);

export const totalStyle = style({
  ...machine,
  margin: 0,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.1em",
  color: vars.colors.mutedForeground,
});

export const groupsStyle = style({
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const groupStyle = recipe({
  base: {
    position: "relative",
    transition: `opacity 220ms ${motion.easing.signature}`,
    selectors: {
      "&[data-dimmed]": { opacity: 0.28 },
    },
  },
  variants: {
    domain: {
      frontend: {
        vars: {
          [laneVar]: laneColors.frontend,
          [laneTopVar]: laneTops.frontend,
          [laneBottomVar]: laneBottoms.frontend,
          [laneOnInkVar]: laneOnInk.frontend,
        },
      },
      backend: {
        vars: {
          [laneVar]: laneColors.backend,
          [laneTopVar]: laneTops.backend,
          [laneBottomVar]: laneBottoms.backend,
          [laneOnInkVar]: laneOnInk.backend,
        },
      },
      creative: {
        vars: {
          [laneVar]: laneColors.creative,
          [laneTopVar]: laneTops.creative,
          [laneBottomVar]: laneBottoms.creative,
          [laneOnInkVar]: laneOnInk.creative,
        },
      },
      systems: {
        vars: {
          [laneVar]: laneColors.systems,
          [laneTopVar]: laneTops.systems,
          [laneBottomVar]: laneBottoms.systems,
          [laneOnInkVar]: laneOnInk.systems,
        },
      },
    },
  },
});

export const commitListStyle = style({
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const rowStyle = style({
  position: "relative",
  display: "grid",
  gridTemplateColumns: `${geometry.column} minmax(0, 1fr)`,
  columnGap: geometry.gap,
  alignItems: "start",
  minHeight: `calc(${fallbackVar(linesVar, "1")} * ${geometry.line})`,
});

globalStyle(`[data-reveal="idle"] ${rowStyle}`, {
  opacity: 0,
});

globalStyle(`[data-reveal="revealed"] ${rowStyle}`, {
  animation: `log-row ${motion.duration.base} ${motion.easing.signature} backwards`,
  animationDelay: `${ROW_START + MAX_STAGGERED_ROWS * ROW_STEP}ms`,
});

for (let index = 0; index < MAX_STAGGERED_ROWS; index += 1) {
  globalStyle(`[data-reveal="revealed"] ${rowStyle}[data-row="${index}"]`, {
    animationDelay: `${ROW_START + index * ROW_STEP}ms`,
  });
}

export const trackStyle = style({
  position: "absolute",
  left: `calc(${geometry.glyph} * 1.8 + 3px)`,
  right: 0,
  top: `calc(${nodeLine} - 0.5px)`,
  height: "1px",
  backgroundImage: `linear-gradient(90deg, ${laneTopVar}, color-mix(in srgb, ${laneVar} 45%, transparent))`,
  pointerEvents: "none",
  "::after": {
    content: '""',
    position: "absolute",
    right: 0,
    top: "-3px",
    width: "1px",
    height: "7px",
    backgroundColor: `color-mix(in srgb, ${laneVar} 45%, transparent)`,
  },
});

globalStyle(`[data-reveal="idle"] ${trackStyle}`, {
  clipPath: "inset(0 100% 0 0)",
});

globalStyle(`[data-reveal="revealed"] ${trackStyle}`, {
  animation: `log-draw 700ms ${motion.easing.signature} backwards`,
  animationDelay: `${ROW_START + MAX_STAGGERED_ROWS * ROW_STEP + TRACK_LAG}ms`,
});

for (let index = 0; index < MAX_STAGGERED_ROWS; index += 1) {
  globalStyle(`[data-reveal="revealed"] ${rowStyle}[data-row="${index}"] ${trackStyle}`, {
    animationDelay: `${ROW_START + index * ROW_STEP + TRACK_LAG}ms`,
  });
}

export const tipStyle = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing.sm,
  paddingBottom: vars.spacing.xl,
  "@media": {
    [breakpoints.lg]: {
      display: "grid",
      gridTemplateColumns: "minmax(0, 17rem) minmax(0, 1fr)",
      columnGap: "2.5rem",
      alignItems: "start",
      paddingBottom: vars.spacing.xl,
    },
    [breakpoints.xl]: {
      gridTemplateColumns: "minmax(0, 21.25rem) minmax(0, 1fr)",
      columnGap: vars.spacing["2xl"],
    },
  },
});

export const tipColumnStyle = style({
  display: "contents",
  "@media": {
    [breakpoints.lg]: {
      display: "flex",
      flexDirection: "column",
      gap: vars.spacing.sm,
      minWidth: 0,
    },
  },
});

const order = (value: number) => ({ order: value });

export const refsStyle = style({
  ...order(0),
  alignSelf: "flex-start",
  display: "flex",
  flexWrap: "wrap",
  gap: vars.spacing.xs,
  marginTop: `calc(${nodeLine} - 0.6875rem)`,
});

const pill = {
  ...machine,
  display: "inline-flex",
  alignItems: "center",
  gap: "0.35em",
  height: "1.375rem",
  padding: "0 0.5rem",
  boxSizing: "border-box",
  borderRadius: vars.radius.xs,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.05em",
  whiteSpace: "nowrap",
} as const;

export const refStyle = recipe({
  base: pill,
  variants: {
    kind: {
      head: {
        backgroundColor: vars.colors.foreground,
        backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${vars.colors.foreground} 86%, ${vars.colors.background}), ${vars.colors.foreground} 70%)`,
        color: vars.colors.background,
        boxShadow: `0 1px 2px color-mix(in srgb, ${vars.colors.foreground} 20%, transparent)`,
      },
      branch: {
        backgroundColor: `color-mix(in srgb, ${laneVar} 18%, ${vars.colors.background})`,
        border: `1px solid ${laneVar}`,
      },
      main: {
        height: "1.25rem",
        border: `1px solid ${vars.colors.foreground}`,
      },
      tag: {
        height: "1.25rem",
        backgroundColor: `color-mix(in srgb, ${vars.colors.primary} 34%, ${vars.colors.background})`,
        border: `1px solid color-mix(in oklab, ${vars.colors.primary} 65%, ${vars.colors.foreground})`,
      },
    },
  },
});

export const headLabelStyle = style({ color: vars.colors.primary });
export const headArrowStyle = style({
  color: `color-mix(in srgb, ${vars.colors.background} 60%, transparent)`,
});
export const headSlugStyle = style({ color: laneOnInkVar });

export const companyStyle = style({
  ...order(1),
  margin: `${vars.spacing.xs} 0 0`,
  fontSize: vars.fontSize["2xl"],
  ...weight(vars.fontWeight.bold),
  lineHeight: 1.05,
  letterSpacing: "-0.02em",
  "@media": {
    [breakpoints.lg]: {
      marginTop: vars.spacing.sm,
      fontSize: vars.fontSize["3xl"],
    },
  },
});

export const roleStyle = style({
  ...order(2),
  margin: 0,
  fontSize: vars.fontSize.base,
  lineHeight: vars.lineHeight.snug,
});

export const periodStyle = style({
  ...machine,
  ...order(3),
  margin: 0,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.1em",
  "@media": {
    [breakpoints.lg]: {
      alignSelf: "flex-start",
      display: "inline-flex",
      alignItems: "center",
      height: "1.375rem",
      marginTop: `calc(${nodeLine} - 0.6875rem)`,
      marginLeft: "-0.625rem",
      padding: "0 0.625rem",
      backgroundColor: vars.colors.background,
    },
  },
});

export const durationStyle = style({
  color: vars.colors.mutedForeground,
});

export const locationStyle = style({
  ...machine,
  ...order(4),
  margin: 0,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: vars.colors.mutedForeground,
});

export const descriptionStyle = style({
  ...order(5),
  marginTop: vars.spacing.xs,
  "@media": {
    [breakpoints.lg]: {
      marginTop: vars.spacing.md,
    },
  },
});

export const descriptionTextStyle = style({
  margin: 0,
  maxWidth: "30em",
  fontSize: vars.fontSize.base,
  lineHeight: 1.55,
  textWrap: "pretty",
});

export const commitDescriptionTextStyle = style({
  margin: 0,
  textWrap: "pretty",
});

export const stackStyle = style({
  ...order(6),
  margin: `${vars.spacing.xs} 0 0`,
  padding: 0,
  listStyle: "none",
  display: "flex",
  flexWrap: "wrap",
  gap: vars.spacing.sm,
});

export const mixStyle = style({
  ...order(7),
  display: "flex",
  flexDirection: "column",
  gap: "0.375rem",
  marginTop: vars.spacing.sm,
});

export const mixLedsStyle = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "2px",
});

export const mixLedStyle = recipe({
  base: {
    display: "block",
    width: "7px",
    height: "10px",
    borderRadius: "1.5px",
    boxShadow: `inset 0 -1px 0 color-mix(in srgb, ${vars.colors.foreground} 18%, transparent)`,
  },
  variants: {
    domain: {
      frontend: { backgroundImage: led(domainAccents.frontend) },
      backend: { backgroundImage: led(domainAccents.backend) },
      creative: { backgroundImage: led(domainAccents.creative) },
      systems: { backgroundImage: led(domainAccents.systems) },
    },
  },
});

export const mixLabelStyle = style({
  ...machine,
  margin: 0,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.08em",
  color: vars.colors.mutedForeground,
});

export const commitStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.375rem",
  paddingBottom: vars.spacing.lg,
  "@media": {
    [breakpoints.lg]: {
      display: "grid",
      gridTemplateColumns: "minmax(0, 17rem) minmax(0, 1fr)",
      columnGap: "2.5rem",
      alignItems: "start",
      paddingBottom: vars.spacing.lg,
    },
    [breakpoints.xl]: {
      gridTemplateColumns: "minmax(0, 21.25rem) minmax(0, 1fr)",
      columnGap: vars.spacing["2xl"],
    },
  },
});

export const commitHeadStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.375rem",
  minWidth: 0,
});

export const commitTitleStyle = style({
  margin: `calc(${nodeLine} - 0.5lh) 0 0`,
  fontSize: vars.fontSize.base,
  ...weight(vars.fontWeight.semibold),
  lineHeight: vars.lineHeight.tight,
  letterSpacing: "-0.01em",
  "@media": {
    [breakpoints.lg]: { fontSize: vars.fontSize.lg },
  },
});

export const commitDomainStyle = style({
  ...machine,
  margin: 0,
  display: "inline-flex",
  alignItems: "center",
  gap: "0.45rem",
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.1em",
  color: vars.colors.mutedForeground,
});

export const commitLedStyle = recipe({
  base: {
    display: "block",
    width: "6px",
    height: "6px",
    borderRadius: "1.5px",
  },
  variants: {
    domain: {
      frontend: { backgroundImage: led(domainAccents.frontend) },
      backend: { backgroundImage: led(domainAccents.backend) },
      creative: { backgroundImage: led(domainAccents.creative) },
      systems: { backgroundImage: led(domainAccents.systems) },
    },
  },
});

export const commitBodyStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing.sm,
  minWidth: 0,
});

export const commitDescriptionStyle = style({
  margin: `${vars.spacing.xs} 0 0`,
  maxWidth: "34em",
  fontSize: vars.fontSize.base,
  lineHeight: 1.55,
  "@media": {
    [breakpoints.lg]: {
      margin: `calc(${nodeLine} - 0.5lh) 0 0`,
    },
  },
});

export const hashStyle = style({
  color: `color-mix(in oklab, ${vars.colors.mutedForeground} 72%, ${vars.colors.background})`,
});

export const tipHashStyle = style([
  hashStyle,
  {
    ...machine,
    display: "inline-flex",
    alignItems: "center",
    height: "1.375rem",
    marginLeft: "-0.375rem",
    padding: "0 0.375rem",
    backgroundColor: vars.colors.background,
    fontSize: vars.fontSize.xs,
    letterSpacing: "0.08em",
  },
]);

export const commitStatStyle = style({
  ...machine,
  margin: 0,
  display: "flex",
  flexWrap: "wrap",
  gap: `0 ${vars.spacing.sm}`,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.08em",
  color: vars.colors.mutedForeground,
});

export const statPlusStyle = recipe({
  base: { letterSpacing: "0.02em" },
  variants: {
    domain: {
      frontend: { color: laneColors.frontend },
      backend: { color: laneColors.backend },
      creative: { color: laneColors.creative },
      systems: { color: laneColors.systems },
    },
  },
});

export const diffStyle = recipe({
  base: { position: "relative" },
  variants: {
    domain: {
      lane: { vars: { [diffColorVar]: laneVar } },
      frontend: { vars: { [diffColorVar]: laneColors.frontend } },
      backend: { vars: { [diffColorVar]: laneColors.backend } },
      creative: { vars: { [diffColorVar]: laneColors.creative } },
      systems: { vars: { [diffColorVar]: laneColors.systems } },
    },
  },
});

export const diffGutterStyle = style({
  ...machine,
  position: "absolute",
  top: 0,
  bottom: 0,
  left: "-0.875rem",
  overflow: "hidden",
  whiteSpace: "pre",
  fontSize: vars.fontSize.base,
  lineHeight: 1.55,
  color: `color-mix(in srgb, ${diffColorVar} 70%, transparent)`,
  pointerEvents: "none",
  userSelect: "none",
  "@media": {
    [breakpoints.lg]: { left: "-1.25rem" },
  },
});

export const machineRowStyle = style({
  ...machine,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: `0.25rem ${vars.spacing.sm}`,
  minHeight: geometry.line,
  boxSizing: "border-box",
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.08em",
  color: vars.colors.mutedForeground,
});

export const mergedNameStyle = style({
  color: vars.colors.foreground,
  ...weight(vars.fontWeight.extrabold),
});

export const footStyle = style({
  ...machine,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: `0.625rem ${vars.spacing.lg}`,
  paddingTop: vars.spacing.lg,
  paddingLeft: `calc(${geometry.column} + ${geometry.gap})`,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.08em",
  color: vars.colors.mutedForeground,
});

export const endStyle = style({
  color: vars.colors.foreground,
  flexBasis: "100%",
  "@media": {
    [breakpoints.md]: { flexBasis: "auto", marginRight: "auto" },
  },
});

export const legendStyle = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: `0.625rem ${vars.spacing.md}`,
});

export const legendItemStyle = style({
  display: "inline-flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  color: vars.colors.foreground,
});

export const legendSwatchStyle = recipe({
  base: {
    display: "block",
    width: "22px",
    height: "3px",
    borderRadius: "2px",
  },
  variants: {
    domain: {
      frontend: {
        backgroundImage: `linear-gradient(90deg, ${laneBottoms.frontend}, ${laneTops.frontend})`,
      },
      backend: {
        backgroundImage: `linear-gradient(90deg, ${laneBottoms.backend}, ${laneTops.backend})`,
      },
      creative: {
        backgroundImage: `linear-gradient(90deg, ${laneBottoms.creative}, ${laneTops.creative})`,
      },
      systems: {
        backgroundImage: `linear-gradient(90deg, ${laneBottoms.systems}, ${laneTops.systems})`,
      },
    },
  },
});
