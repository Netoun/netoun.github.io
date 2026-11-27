import { arrival, motion } from "@styles/motion.css";
import { breakpoints } from "@styles/responsive.css";
import { vars } from "@styles/theme.css";
import { globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { weight } from "@styles/weight";

const machine = {
  fontFamily: vars.fontFamily.doto,
  ...weight(vars.fontWeight.extrabold),
  fontVariantNumeric: "tabular-nums",
} as const;

const rule = `1px solid color-mix(in srgb, ${vars.colors.cardBorder} 55%, transparent)`;

const COMMAND_STEPS = 23;
const ROW_START = arrival.output;
const ROW_STEP = 60;
const MAX_STAGGERED_ROWS = 12;

const columns = {
  md: {
    gridTemplateAreas: '"id name status date"',
    gridTemplateColumns: "4.5rem minmax(0, 1fr) 6.5rem 5.5rem",
  },
  lg: {
    gridTemplateAreas: '"id name status host date"',
    gridTemplateColumns: "4.5rem minmax(0, 1fr) 6.5rem minmax(0, 1.3fr) 5.5rem",
  },
  xl: {
    gridTemplateAreas: '"id name status host stack date"',
    gridTemplateColumns: "4.5rem 14rem 6.5rem minmax(0, 1.2fr) minmax(0, 1fr) 5.5rem",
  },
};

export const windowStyle = style({
  position: "relative",
  overflow: "hidden",
  borderRadius: vars.radius.md,
  border: vars.border.strong,
  backgroundColor: vars.colors.card,
  backgroundImage: `
    radial-gradient(120% 70% at 0% 0%, color-mix(in srgb, white 55%, transparent), transparent 60%),
    linear-gradient(180deg, transparent 40%, color-mix(in srgb, ${vars.colors.cardBorder} 22%, transparent))
  `,
  boxShadow: vars.boxShadow.restCard,
  color: vars.colors.foreground,
});

export const commandBarStyle = style({
  ...machine,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.spacing.md,
  minHeight: "3rem",
  padding: `0 ${vars.spacing.md}`,
  borderBottom: rule,
  backgroundImage: `linear-gradient(180deg, color-mix(in srgb, white 45%, transparent), transparent)`,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.06em",
  "@media": {
    [breakpoints.sm]: {
      fontSize: vars.fontSize.sm,
    },
    [breakpoints.md]: {
      padding: `0 ${vars.spacing.lg}`,
      fontSize: vars.fontSize.base,
    },
  },
});

export const commandStyle = style({
  display: "flex",
  alignItems: "center",
  minWidth: 0,
  whiteSpace: "nowrap",
});

export const commandTextStyle = style({
  overflow: "hidden",
});

globalStyle(`[data-reveal="idle"] ${commandTextStyle}`, {
  clipPath: "inset(0 100% 0 0)",
});

globalStyle(`[data-reveal="revealed"] ${commandTextStyle}`, {
  animation: `monitor-type ${arrival.commandDuration}ms steps(${COMMAND_STEPS}) ${arrival.commandDelay}ms both`,
});

export const cursorStyle = style({
  marginLeft: "0.25em",
  animation: "blink 1s step-end infinite",
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      animation: "none",
    },
  },
});

export const summaryStyle = style({
  display: "grid",
  gap: vars.spacing.lg,
  padding: vars.spacing.md,
  borderBottom: rule,
  "@media": {
    [breakpoints.md]: {
      padding: vars.spacing.lg,
    },
    [breakpoints.lg]: {
      gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)",
      gap: vars.spacing["2xl"],
    },
  },
});

export const statsStyle = style({
  ...machine,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: vars.spacing.sm,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.1em",
});

export const statRowStyle = style({
  display: "flex",
  gap: vars.spacing.md,
});

export const statTermStyle = style({
  flexShrink: 0,
  width: "4.5rem",
  color: vars.colors.mutedForeground,
});

export const statValueStyle = style({
  margin: 0,
});

export const statNoteStyle = style({
  color: vars.colors.mutedForeground,
});

export const columnsStyle = style({
  ...machine,
  display: "flex",
  alignItems: "center",
  gap: vars.spacing.lg,
  minHeight: "2.75rem",
  padding: `0 ${vars.spacing.md}`,
  backgroundColor: vars.colors.foreground,
  backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${vars.colors.foreground} 84%, ${vars.colors.background}), ${vars.colors.foreground} 70%)`,
  color: vars.colors.background,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  "@media": {
    [breakpoints.md]: {
      display: "grid",
      ...columns.md,
      columnGap: vars.spacing.md,
      padding: `0 ${vars.spacing.lg}`,
    },
    [breakpoints.lg]: columns.lg,
    [breakpoints.xl]: columns.xl,
  },
});

export const sortLabelStyle = style({
  color: `color-mix(in srgb, ${vars.colors.background} 72%, transparent)`,
  "@media": {
    [breakpoints.md]: { display: "none" },
  },
});

export const columnLabelStyle = recipe({
  base: {
    display: "none",
  },
  variants: {
    column: {
      id: {
        gridArea: "id",
        "@media": { [breakpoints.md]: { display: "block" } },
      },
      host: {
        gridArea: "host",
        "@media": { [breakpoints.lg]: { display: "block" } },
      },
      stack: {
        gridArea: "stack",
        "@media": { [breakpoints.xl]: { display: "block" } },
      },
    },
  },
});

export const sortButtonStyle = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4em",
    minHeight: "2.75rem",
    padding: 0,
    border: "none",
    background: "none",
    color: "inherit",
    font: "inherit",
    letterSpacing: "inherit",
    textTransform: "inherit",
    cursor: "pointer",
    transition: `color ${motion.duration.fast} ${motion.easing.out}`,
    selectors: {
      "&[data-hovered]": { color: vars.colors.primary },
      "&[data-focus-visible]": {
        outline: `2px solid ${vars.colors.primary}`,
        outlineOffset: "2px",
        borderRadius: vars.radius.xs,
      },
    },
  },
  variants: {
    column: {
      name: { gridArea: "name", justifySelf: "start" },
      status: { gridArea: "status", justifySelf: "start" },
      date: { gridArea: "date", justifySelf: "end" },
    },
  },
});

export const sortIndicatorStyle = recipe({
  base: {
    display: "inline-block",
    width: "0.8em",
    textAlign: "center",
  },
  variants: {
    active: {
      true: { opacity: 1 },
      false: { opacity: 0 },
    },
  },
});

export const listStyle = style({
  outline: "none",
});

export const rowStyle = style({
  position: "relative",
  display: "grid",
  gridTemplateAreas: `
    "id status date"
    "name name name"
    "host host host"
    "media media media"
    "description description description"
    "stack stack stack"
  `,
  gridTemplateColumns: "auto minmax(0, 1fr) auto",
  columnGap: vars.spacing.md,
  rowGap: vars.spacing.sm,
  padding: vars.spacing.md,
  borderBottom: rule,
  outline: "none",
  cursor: "default",
  transition: `background-color ${motion.duration.fast} ${motion.easing.out}`,
  selectors: {
    "&:last-child": { borderBottom: "none" },
    "&[data-focus-visible]": {
      outline: `2px solid ${vars.colors.foreground}`,
      outlineOffset: "-2px",
    },
  },
  "@media": {
    [breakpoints.md]: {
      ...columns.md,
      rowGap: 0,
      minHeight: "2.75rem",
      padding: `0 ${vars.spacing.lg}`,
      alignItems: "center",
      cursor: "pointer",
      selectors: {
        "&[data-hovered]:not([data-selected])": {
          backgroundColor: `color-mix(in srgb, ${vars.colors.secondary} 8%, transparent)`,
        },
        "&[data-selected]": {
          backgroundImage: `linear-gradient(90deg, color-mix(in srgb, ${vars.colors.secondary} 32%, transparent), color-mix(in srgb, ${vars.colors.secondary} 18%, transparent) 65%, color-mix(in srgb, ${vars.colors.secondary} 10%, transparent))`,
        },
      },
    },
    [breakpoints.lg]: columns.lg,
    [breakpoints.xl]: columns.xl,
  },
});

globalStyle(`[data-reveal="idle"] ${rowStyle}`, {
  opacity: 0,
});

globalStyle(`[data-reveal="revealed"] ${windowStyle}:not([data-sorted]) ${rowStyle}`, {
  animation: `monitor-row ${motion.duration.base} ${motion.easing.signature} both`,
  animationDelay: `${ROW_START + (MAX_STAGGERED_ROWS - 1) * ROW_STEP}ms`,
});

for (let index = 0; index < MAX_STAGGERED_ROWS; index += 1) {
  globalStyle(
    `[data-reveal="revealed"] ${windowStyle}:not([data-sorted]) ${rowStyle}:nth-child(${index + 1})`,
    { animationDelay: `${ROW_START + index * ROW_STEP}ms` },
  );
}

export const cellIdStyle = style({
  ...machine,
  gridArea: "id",
  display: "flex",
  alignItems: "center",
  gap: "0.4em",
  fontSize: vars.fontSize.sm,
  letterSpacing: "0.1em",
});

export const caretStyle = style({
  display: "none",
  opacity: 0,
  transition: `opacity ${motion.duration.fast} ${motion.easing.out}`,
  "@media": {
    [breakpoints.md]: {
      display: "inline",
      selectors: {
        [`${rowStyle}[data-selected] &`]: { opacity: 1 },
      },
    },
  },
});

export const cellNameStyle = style({
  gridArea: "name",
  justifySelf: "start",
  maxWidth: "100%",
  fontFamily: vars.fontFamily.ppNeueMontreal,
  fontSize: vars.fontSize.xl,
  ...weight(vars.fontWeight.semibold),
  lineHeight: vars.lineHeight.tight,
  color: vars.colors.foreground,
  textDecoration: "none",
  ":hover": {
    textDecoration: "underline",
    textUnderlineOffset: "4px",
  },
  ":focus-visible": {
    outline: `2px solid ${vars.colors.foreground}`,
    outlineOffset: "2px",
    borderRadius: vars.radius.xs,
  },
  "@media": {
    [breakpoints.md]: {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      fontSize: vars.fontSize.base,
    },
  },
});

export const cellStatusStyle = style({
  ...machine,
  gridArea: "status",
  display: "flex",
  alignItems: "center",
  gap: "0.6em",
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.12em",
});

export const statusBoxStyle = style({
  marginRight: "0.15em",
});

globalStyle(`${cellStatusStyle} ${statusBoxStyle}`, {
  width: "20px",
});

globalStyle(`${rowStyle}[data-selected] ${statusBoxStyle}`, {
  transform: "rotateX(-24deg) rotateY(28deg)",
});

export const cellHostStyle = style({
  ...machine,
  gridArea: "host",
  minWidth: 0,
  overflowWrap: "anywhere",
  fontSize: vars.fontSize.sm,
  letterSpacing: "0.04em",
  color: vars.colors.mutedForeground,
  "@media": {
    [breakpoints.md]: { display: "none" },
    [breakpoints.lg]: {
      display: "block",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
  },
});

export const cellStackStyle = style({
  gridArea: "stack",
  minWidth: 0,
  fontSize: vars.fontSize.sm,
  lineHeight: "1.4",
  color: vars.colors.mutedForeground,
  "@media": {
    [breakpoints.md]: { display: "none" },
    [breakpoints.xl]: {
      display: "block",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
  },
});

export const cellDateStyle = style({
  ...machine,
  gridArea: "date",
  justifySelf: "end",
  fontSize: vars.fontSize.sm,
  letterSpacing: "0.1em",
});

export const cellMediaStyle = style({
  gridArea: "media",
  marginTop: vars.spacing.xs,
  "@media": {
    [breakpoints.md]: { display: "none" },
  },
});

export const cellDescriptionStyle = style({
  gridArea: "description",
  margin: 0,
  fontSize: vars.fontSize.base,
  lineHeight: "1.45",
  textWrap: "pretty",
  "@media": {
    [breakpoints.md]: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "1px",
      height: "1px",
      overflow: "hidden",
      clipPath: "inset(50%)",
      whiteSpace: "nowrap",
    },
  },
});

export const keysStyle = style({
  ...machine,
  display: "none",
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.1em",
  "@media": {
    [breakpoints.md]: {
      display: "flex",
      alignItems: "center",
      gap: vars.spacing.lg,
      minHeight: "3.25rem",
      padding: `0 ${vars.spacing.md}`,
      borderTop: rule,
      backgroundImage: `linear-gradient(0deg, color-mix(in srgb, ${vars.colors.cardBorder} 28%, transparent), transparent)`,
    },
  },
});

export const keyStyle = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.6em",
  minHeight: "2.75rem",
  padding: `0 ${vars.spacing.sm}`,
  border: "none",
  background: "none",
  color: vars.colors.foreground,
  font: "inherit",
  letterSpacing: "inherit",
  textDecoration: "none",
  cursor: "pointer",
  selectors: {
    "&:hover, &[data-hovered]": {
      textDecoration: "underline",
      textUnderlineOffset: "4px",
    },
    "&:focus-visible, &[data-focus-visible]": {
      outline: `2px solid ${vars.colors.foreground}`,
      outlineOffset: "2px",
      borderRadius: vars.radius.xs,
    },
  },
});

export const labsKeyStyle = style({
  transition: `transform ${motion.duration.fast} ${motion.easing.signature}`,
  selectors: {
    "&:active": { transform: motion.press },
  },
});

export const keysSpacerStyle = style({
  flexGrow: 1,
});
