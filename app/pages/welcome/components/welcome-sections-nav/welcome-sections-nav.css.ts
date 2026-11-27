import { createVar, fallbackVar, globalStyle, style } from "@vanilla-extract/css";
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

const OPEN_DURATION = "360ms";
const CLOSE_DURATION = "200ms";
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

export const navStyle = style({
  vars: {
    [rowHeight]: "1.75rem",
    [controlHeight]: "1.75rem",
    [padTop]: "0.25rem",
    [trackGap]: "0.125rem",
    [restRadius]: "1.5625rem",
    [openRadius]: "1rem",
    [labelSize]: vars.fontSize.xs,
    [vars.colors.ring]: vars.colors.primary,
  },
  position: "fixed",
  zIndex: 40,
  left: DOCK_OFFSET,
  right: DOCK_OFFSET,
  bottom: `max(${DOCK_OFFSET}, env(safe-area-inset-bottom))`,
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto auto",
  gridTemplateRows: "0fr auto auto",
  gridTemplateAreas: `"list list list" "toggle divider labs" "track track track"`,
  alignItems: "center",
  columnGap: vars.spacing.sm,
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

  opacity: 0,
  pointerEvents: "none",
  transform: "translateY(1rem)",
  transitionProperty: "opacity, transform, grid-template-rows, border-radius",
  transitionDuration: `${motion.duration.base}, ${motion.duration.base}, ${CLOSE_DURATION}, ${CLOSE_DURATION}`,
  transitionTimingFunction: motion.easing.signature,

  "@media": {
    [breakpoints.md]: {
      left: vars.spacing.lg,
      right: "auto",
      bottom: vars.spacing.lg,
      gridTemplateColumns: "auto auto auto",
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
      },
    },
  },

  selectors: {
    "&[data-visible], &:focus-within": {
      opacity: 1,
      pointerEvents: "auto",
      transform: "none",
    },
    "&:focus-within": { zIndex: 42 },
    "&[data-open]": {
      gridTemplateRows: "1fr auto auto",
      borderRadius: openRadius,
      transitionDuration: `${motion.duration.base}, ${motion.duration.base}, ${OPEN_DURATION}, ${OPEN_DURATION}`,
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

export const trackStyle = style({
  gridArea: "track",
  position: "relative",
  height: "0.625rem",
  marginTop: trackGap,
  marginInline: "1.25rem",
  pointerEvents: "none",
});

export const trackSvgStyle = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  overflow: "visible",
});

export const trackBaseStyle = style({
  fill: "none",
  stroke: paperAt(14),
  strokeWidth: 1.5,
  strokeLinecap: "round",
});

export const sectionsNavLit = createVar();

const BLEED = "0.5rem";
const litEdge = `calc(${BLEED} + (100% - ${BLEED}) * ${fallbackVar(sectionsNavLit, "0")})`;

export const trackLitStyle = style({
  position: "absolute",
  top: `calc(-1 * ${BLEED})`,
  bottom: `calc(-1 * ${BLEED})`,
  left: `calc(-1 * ${BLEED})`,
  right: 0,
  maskImage: `linear-gradient(90deg, #000 calc(${litEdge} - 0.375rem), transparent ${litEdge})`,
});

globalStyle(`${trackLitStyle} > svg`, {
  top: BLEED,
  bottom: BLEED,
  left: BLEED,
  width: `calc(100% - ${BLEED})`,
  height: `calc(100% - 2 * ${BLEED})`,
});

export const trackHaloStyle = style({
  fill: "none",
  strokeWidth: 5,
  strokeLinecap: "round",
  opacity: 0.55,
  filter: "blur(2.5px)",
});

export const trackNeonStyle = style({
  fill: "none",
  strokeWidth: 2,
  strokeLinecap: "round",
});

export const gradientStopStartStyle = style({
  stopColor: vars.colors.primary,
});

export const gradientStopMidStyle = style({
  stopColor: vars.colors.secondary,
});

export const gradientStopEndStyle = style({
  stopColor: vars.colors.tertiary,
});

export const stationStyle = style({
  position: "absolute",
  top: "50%",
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
  },
});

for (let index = 0; index < 5; index++) {
  globalStyle(`${stationStyle}:nth-child(${index + 3})`, {
    left: `${index * 25}%`,
  });
}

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
  },
});

export const toggleLabelStyle = style({
  flex: 1,
  minWidth: 0,
  overflow: "hidden",
});

export const indexStyle = style({
  ...weight(800),
  color: vars.colors.mutedForegroundOnDark,
});

export const currentNameStyle = style({
  display: "inline-block",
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
    [`${navStyle}[data-open] &`]: {
      transform: "rotate(180deg)",
    },
  },
});

export const dividerStyle = style({
  gridArea: "divider",
  width: "1px",
  height: "1rem",
  backgroundColor: paperAt(16),
});

export const labsStyle = style({
  ...machine,
  gridArea: "labs",
  display: "inline-flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  height: controlHeight,
  marginRight: "0.75rem",
  paddingInline: "0.5rem",
  borderRadius: vars.radius.sm,
  ...weight(vars.fontWeight.extrabold),
  color: paperAt(82),
  textDecoration: "none",
  transition: `color ${motion.duration.fast} ${motion.easing.out}, transform ${motion.duration.fast} ${motion.easing.signature}`,
  selectors: {
    "&:hover, &:focus-visible": {
      color: vars.colors.primary,
    },
    "&:active": {
      transform: motion.press,
    },
  },
});

export const listRegionStyle = style({
  gridArea: "list",
  minHeight: 0,
  overflow: "hidden",
  opacity: 0,
  transition: `opacity 120ms ${motion.easing.out}`,
  selectors: {
    [`${navStyle}[data-open] &`]: {
      opacity: 1,
      transitionDuration: "220ms",
    },
  },
});

export const listStyle = style({
  display: "flex",
  flexDirection: "column",
  listStyle: "none",
  margin: 0,
  padding: "0.625rem 0.75rem calc(0.25rem + 1px)",
  backgroundImage: `linear-gradient(${paperAt(12)}, ${paperAt(12)})`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center bottom",
  backgroundSize: "calc(100% - 1.5rem) 1px",
});

export const linkStyle = style({
  ...machine,
  display: "flex",
  alignItems: "center",
  height: rowHeight,
  paddingInline: vars.spacing.sm,
  borderRadius: vars.radius.sm,
  ...weight(800),
  color: vars.colors.mutedForegroundOnDark,
  textDecoration: "none",
  transition: `color ${motion.duration.fast} ${motion.easing.out}`,
  selectors: {
    '&[aria-current="true"]': {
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

export const linkNameStyle = style({
  display: "inline-block",
  selectors: {
    [`${navStyle}[data-open] &`]: {
      animation: "nav-type 300ms steps(12) both",
    },
  },
});

for (let index = 1; index <= 5; index++) {
  globalStyle(`${listStyle} > li:nth-child(${index}) ${linkNameStyle}`, {
    animationDelay: `${40 + index * 40}ms`,
  });
}

export const srOnlyStyle = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
});
