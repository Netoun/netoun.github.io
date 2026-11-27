import { createVar, fallbackVar, globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { DOCK_HEIGHT, DOCK_OFFSET } from "@/styles/dock.css";
import { motion } from "@/styles/motion.css";
import { breakpoints } from "@/styles/responsive.css";
import { vars } from "@/styles/theme.css";
import { weight } from "@styles/weight";

const rowHeight = createVar();
const controlHeight = createVar();
const padTop = createVar();
const trackGap = createVar();
const restRadius = createVar();
const openRadius = createVar();
const labelSize = createVar();
const iconSize = createVar();

const OPEN_DURATION = "360ms";
const TOUCH = "(hover: none)";

const paperAt = (percent: number) =>
  `color-mix(in srgb, ${vars.colors.background} ${percent}%, transparent)`;

const machine = {
  fontFamily: vars.fontFamily.doto,
  fontSize: labelSize,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  whiteSpace: "pre",
} as const;

export const dockStyle = style({
  vars: {
    [rowHeight]: "1.75rem",
    [controlHeight]: "1.75rem",
    [padTop]: "0.25rem",
    [trackGap]: "0.125rem",
    [restRadius]: "1.5625rem",
    [openRadius]: "1rem",
    [labelSize]: vars.fontSize.xs,
    [iconSize]: "0.875rem",
    [vars.colors.ring]: vars.colors.primary,
  },
  position: "fixed",
  zIndex: 40,
  left: DOCK_OFFSET,
  right: DOCK_OFFSET,
  bottom: `max(${DOCK_OFFSET}, env(safe-area-inset-bottom))`,
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto auto auto",
  gridTemplateRows: "0fr auto auto",
  gridTemplateAreas: `"list list list list" "toggle divider previous next" "track track track track"`,
  alignItems: "center",
  columnGap: vars.spacing.xs,
  paddingTop: padTop,
  paddingBottom: "0.375rem",
  overflow: "hidden",
  borderRadius: restRadius,
  border: `1px solid ${paperAt(14)}`,
  backgroundColor: `color-mix(in srgb, ${vars.colors.foreground} 98%, ${vars.colors.accent})`,
  backgroundImage: `linear-gradient(180deg, ${paperAt(8)}, transparent 60%)`,
  boxShadow: [
    `inset 0 1px 0 color-mix(in srgb, white 9%, transparent)`,
    `0 1px 2px color-mix(in srgb, ${vars.colors.foreground} 22%, transparent)`,
    `0 14px 32px -14px color-mix(in srgb, ${vars.colors.foreground} 60%, transparent)`,
  ].join(", "),
  transitionProperty: "opacity, transform, grid-template-rows, border-radius",
  transitionDuration: `${motion.duration.base}, ${motion.duration.base}, ${OPEN_DURATION}, ${OPEN_DURATION}`,
  transitionTimingFunction: motion.easing.signature,

  "@media": {
    [breakpoints.md]: {
      left: vars.spacing.lg,
      right: "auto",
      bottom: vars.spacing.lg,
      width: "21rem",
    },
    [TOUCH]: {
      vars: {
        [rowHeight]: "2.75rem",
        [controlHeight]: "2.75rem",
        [padTop]: "0",
        [trackGap]: "-0.5rem",
        [restRadius]: `calc(${DOCK_HEIGHT} / 2)`,
        [openRadius]: "1.375rem",
        [labelSize]: vars.fontSize.sm,
        [iconSize]: "1rem",
      },
    },
  },

  selectors: {
    '&[data-mode="index"]': {
      gridTemplateColumns: "minmax(0, 1fr)",
      gridTemplateAreas: `"list" "toggle" "track"`,
    },
    "&[data-away]:not(:focus-within)": {
      opacity: 0,
      pointerEvents: "none",
      transform: "translateY(1rem)",
    },
    "&:focus-within": { zIndex: 42 },
    "&[data-open]": {
      gridTemplateRows: "1fr auto auto",
      borderRadius: openRadius,
    },
  },
});

export const scrimStyle = style({
  display: "none",
  "@media": {
    [TOUCH]: {
      display: "block",
      position: "fixed",
      inset: 0,
      zIndex: 39,
      backgroundColor: `color-mix(in srgb, ${vars.colors.foreground} 14%, transparent)`,
      opacity: 0,
      pointerEvents: "none",
      transition: `opacity ${motion.duration.base} ${motion.easing.out}`,
    },
  },
  selectors: {
    "&[data-open]": {
      opacity: 1,
      pointerEvents: "auto",
    },
  },
});

export const dockLit = createVar();
export const stationAt = createVar();

export const trackStyle = style({
  gridArea: "track",
  position: "relative",
  height: "0.625rem",
  marginTop: trackGap,
  marginInline: "1.25rem",
  pointerEvents: "none",
});

export const trackBaseStyle = style({
  position: "absolute",
  left: 0,
  right: 0,
  top: "50%",
  height: "1.5px",
  borderRadius: "2px",
  transform: "translateY(-50%)",
  backgroundColor: paperAt(14),
});

const litEdge = `calc(${fallbackVar(dockLit, "0")} * 100%)`;

export const trackLitStyle = style({
  position: "absolute",
  left: 0,
  right: 0,
  top: "-0.5rem",
  bottom: "-0.5rem",
  maskImage: `linear-gradient(90deg, #000 calc(${litEdge} - 0.375rem), transparent ${litEdge})`,
});

const neon = `linear-gradient(90deg, ${vars.colors.primary}, ${vars.colors.secondary} 50%, ${vars.colors.tertiary})`;

export const trackHaloStyle = style({
  position: "absolute",
  left: 0,
  right: 0,
  top: "50%",
  height: "5px",
  borderRadius: "3px",
  transform: "translateY(-50%)",
  backgroundImage: neon,
  opacity: 0.55,
  filter: "blur(2.5px)",
});

export const trackNeonStyle = style({
  position: "absolute",
  left: 0,
  right: 0,
  top: "50%",
  height: "2px",
  borderRadius: "2px",
  transform: "translateY(-50%)",
  backgroundImage: neon,
});

export const stationStyle = style({
  position: "absolute",
  top: "50%",
  left: `calc(${fallbackVar(stationAt, "0")} * 100%)`,
  width: "4px",
  height: "4px",
  borderRadius: vars.radius.full,
  transform: "translate(-50%, -50%)",
  backgroundColor: `color-mix(in srgb, ${vars.colors.background} 32%, ${vars.colors.foreground})`,
  transition: `background-color ${motion.duration.base} ${motion.easing.out}, box-shadow ${motion.duration.base} ${motion.easing.out}`,
  selectors: {
    "&[data-lit]": {
      backgroundColor: vars.colors.background,
      boxShadow: `0 0 4px ${paperAt(60)}`,
    },
    "&[data-current]": {
      backgroundColor: vars.colors.primary,
      boxShadow: `0 0 6px color-mix(in srgb, ${vars.colors.primary} 70%, transparent)`,
    },
  },
});

export const toggleStyle = style({
  ...machine,
  gridArea: "toggle",
  justifySelf: "stretch",
  display: "flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  minWidth: 0,
  height: controlHeight,
  marginLeft: "0.75rem",
  paddingInline: vars.spacing.sm,
  border: 0,
  borderRadius: vars.radius.sm,
  backgroundColor: "transparent",
  color: vars.colors.background,
  ...weight(vars.fontWeight.extrabold),
  textAlign: "left",
  cursor: "pointer",
  transition: `color ${motion.duration.fast} ${motion.easing.out}`,
  selectors: {
    "&[data-hovered]": {
      color: vars.colors.primary,
    },
    [`${dockStyle}[data-mode="index"] &`]: {
      marginRight: "0.75rem",
    },
  },
});

export const toggleLabelStyle = style({
  flex: 1,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
});

export const indexStyle = style({
  ...weight(800),
  color: vars.colors.mutedForegroundOnDark,
});

export const currentNameStyle = style({
  animation: "nav-type 360ms steps(12) both",
});

export const chevronStyle = style({
  display: "none",
  flex: "none",
  width: "0.875rem",
  height: "0.875rem",
  fill: "none",
  stroke: paperAt(70),
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  transition: `transform ${motion.duration.base} ${motion.easing.signature}`,
  "@media": {
    [TOUCH]: {
      display: "block",
    },
  },
  selectors: {
    [`${dockStyle}[data-open] &`]: {
      transform: "rotate(180deg)",
    },
  },
});

export const dividerStyle = style({
  gridArea: "divider",
  width: "1px",
  height: "1rem",
  marginInline: vars.spacing.xs,
  backgroundColor: paperAt(16),
});

export const stepStyle = style({
  ...machine,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: controlHeight,
  height: controlHeight,
  borderRadius: vars.radius.sm,
  ...weight(vars.fontWeight.extrabold),
  color: paperAt(82),
  textDecoration: "none",
  transition: `color ${motion.duration.fast} ${motion.easing.out}`,
  selectors: {
    "&:hover, &:focus-visible": {
      color: vars.colors.primary,
    },
    "&[data-disabled]": {
      color: paperAt(24),
    },
  },
});

export const stepAreas = styleVariants({
  previous: { gridArea: "previous" },
  next: { gridArea: "next", marginRight: "0.375rem" },
});

export const listRegionStyle = style({
  gridArea: "list",
  minHeight: 0,
  overflow: "hidden",
  opacity: 0,
  transition: `opacity 220ms ${motion.easing.out}`,
  selectors: {
    [`${dockStyle}[data-open] &`]: {
      opacity: 1,
    },
  },
});

export const listStyle = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.375rem",
  padding: "0.75rem 0.75rem calc(0.25rem + 1px)",
  backgroundImage: `linear-gradient(${paperAt(12)}, ${paperAt(12)})`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center bottom",
  backgroundSize: "calc(100% - 1.5rem) 1px",
});

export const groupLabelStyle = style({
  display: "flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  margin: 0,
  height: "1.375rem",
  paddingInline: vars.spacing.sm,
  fontFamily: vars.fontFamily.doto,
  fontSize: vars.fontSize.xs,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  ...weight(800),
  color: vars.colors.mutedForegroundOnDark,
  selectors: {
    "&::after": {
      content: '""',
      flex: 1,
      height: "1px",
      backgroundColor: paperAt(12),
    },
  },
});

export const groupListStyle = style({
  listStyle: "none",
  margin: 0,
  padding: 0,
});

export const linkStyle = style({
  ...machine,
  display: "flex",
  alignItems: "center",
  gap: "0.625rem",
  height: rowHeight,
  paddingInline: vars.spacing.sm,
  borderRadius: vars.radius.sm,
  ...weight(800),
  color: vars.colors.mutedForegroundOnDark,
  textDecoration: "none",
  transition: `color ${motion.duration.fast} ${motion.easing.out}`,
  selectors: {
    '&[aria-current="page"]': {
      ...weight(vars.fontWeight.extrabold),
      color: vars.colors.background,
      backgroundColor: paperAt(8),
    },
    "&:hover, &:focus-visible": {
      color: vars.colors.primary,
    },
    "&:focus-visible": {
      outlineOffset: "-2px",
    },
  },
});

export const indexLinkStyle = style({
  ...weight(vars.fontWeight.extrabold),
  color: paperAt(82),
  boxShadow: `inset 0 1px 0 ${paperAt(12)}`,
  borderRadius: 0,
});

export const linkNameStyle = style({
  display: "inline-block",
  overflow: "hidden",
  textOverflow: "ellipsis",
  selectors: {
    [`${dockStyle}[data-open] &`]: {
      animation: "nav-type 300ms steps(12) both",
    },
  },
});

export const iconStyle = style({
  display: "block",
  flex: "none",
  width: iconSize,
  height: iconSize,
});

export const iconAccents = styleVariants({
  primary: { color: vars.colors.primary },
  secondary: { color: vars.colors.secondary },
  tertiary: { color: `color-mix(in oklab, ${vars.colors.tertiary} 72%, white)` },
});

export const srOnlyStyle = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
});

for (let index = 1; index <= 12; index++) {
  globalStyle(`${listStyle} [data-row="${index}"] ${linkNameStyle}`, {
    animationDelay: `${40 + index * 30}ms`,
  });
}
