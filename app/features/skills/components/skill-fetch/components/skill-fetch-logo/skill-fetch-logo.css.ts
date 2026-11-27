import { breakpoints } from "@styles/responsive.css";
import { vars } from "@styles/theme.css";
import { globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { domainLights, LOGO_START, LOGO_STEP } from "../../skill-fetch.css";
import { weight } from "@styles/weight";

export const logoStyle = style({
  position: "relative",
  margin: 0,
  fontFamily: `Doto, ${vars.fontFamily.mono}`,
  ...weight(vars.fontWeight.extrabold),
  lineHeight: 1,
  letterSpacing: 0,
  whiteSpace: "pre",
  userSelect: "none",
  textShadow: "none",
  filter: `drop-shadow(0 0 0.35em color-mix(in srgb, ${vars.colors.background} 22%, transparent))`,
  fontSize: "0.5rem",
  "@media": {
    [breakpoints.sm]: { fontSize: "0.625rem" },
    [breakpoints.md]: { fontSize: "0.75rem" },
    [breakpoints.lg]: { fontSize: "1rem" },
    [breakpoints.xl]: { fontSize: "1.15625rem" },
  },
});

export const holoStyle = style({
  display: "block",
  backgroundImage: `linear-gradient(120deg, ${domainLights.frontend} 0%, ${domainLights.backend} 45%, ${domainLights.creative} 70%, ${domainLights.frontend} 100%)`,
  backgroundSize: "240% 100%",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  color: "transparent",
  animation: "fetch-holo 14s linear infinite alternate",
  transition: "color 250ms cubic-bezier(0.22, 1, 0.36, 1)",
  selectors: {
    '[data-anim-disabled="true"] &': {
      animationPlayState: "paused",
    },
  },
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      animation: "none",
      transition: "none",
    },
  },
});

export const litTones = styleVariants({
  none: {},
  practice: { color: vars.colors.background },
  frontend: { color: domainLights.frontend },
  backend: { color: domainLights.backend },
  creative: { color: domainLights.creative },
  systems: { color: domainLights.systems },
  tooling: { color: domainLights.tooling },
});

export const rowStyle = style({
  display: "block",
});

const ROWS = 25;

globalStyle(`[data-reveal="idle"] ${holoStyle} ${rowStyle}`, {
  opacity: 0,
});

for (let index = 0; index < ROWS; index += 1) {
  globalStyle(`[data-reveal="revealed"] ${holoStyle} ${rowStyle}:nth-child(${index + 1})`, {
    animation: `fetch-print 1ms linear ${LOGO_START + index * LOGO_STEP}ms both`,
  });
}
