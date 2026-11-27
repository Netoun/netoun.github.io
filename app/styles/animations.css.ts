import { createVar, fallbackVar, globalKeyframes, globalStyle } from "@vanilla-extract/css";
import { motion } from "./motion.css";

export const revealIndex = createVar();

globalKeyframes("blink", {
  "0%": { opacity: 1 },
  "50%": { opacity: 1 },
  "51%": { opacity: 0 },
  "100%": { opacity: 0 },
});

globalKeyframes("glowPulse", {
  "0%": {
    boxShadow: "0 0 0 0 currentColor",
  },
  "70%": {
    boxShadow: "0 0 0 10px transparent",
  },
  "100%": {
    boxShadow: "0 0 0 0 transparent",
  },
});

globalKeyframes("pulse", {
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.35 },
});

globalStyle("[data-reveal] [data-reveal-item]", {
  transitionProperty: "opacity, transform",
  transitionDuration: motion.duration.slow,
  transitionTimingFunction: motion.easing.signature,
  transitionDelay: `calc(${fallbackVar(revealIndex, "0")} * ${motion.staggerStep})`,
});

globalStyle('[data-reveal="idle"] [data-reveal-item]', {
  opacity: 0,
  transform: "translateY(16px)",
});

globalStyle("[data-reveal] [data-reveal-item]", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  },
});

globalKeyframes("monitor-type", {
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0 0 0 0)" },
});

globalKeyframes("monitor-lit", {
  from: { opacity: 0.12 },
  to: { opacity: 1 },
});

globalKeyframes("monitor-row", {
  from: { opacity: 0, transform: "translateY(-4px)" },
  to: { opacity: 1, transform: "none" },
});

globalKeyframes("monitor-cube-spin", {
  from: { transform: "rotateX(-24deg) rotateY(-35deg)" },
  to: { transform: "rotateX(-24deg) rotateY(325deg)" },
});

globalKeyframes("monitor-chrome-sweep", {
  "0%": { backgroundPosition: "150% 0%", opacity: 0 },
  "35%": { opacity: 0.9 },
  "100%": { backgroundPosition: "-50% 100%", opacity: 0 },
});

globalKeyframes("nav-type", {
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0 0 0 0)" },
});

globalKeyframes("labs-type", {
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0 0 0 0)" },
});

globalKeyframes("labs-row", {
  from: { opacity: 0, transform: "translateY(-4px)" },
  to: { opacity: 1, transform: "none" },
});

globalKeyframes("log-row", {
  from: { opacity: 0, transform: "translateY(-6px)" },
  to: { opacity: 1, transform: "none" },
});

globalKeyframes("log-draw", {
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0 0 0 0)" },
});

globalKeyframes("log-ping", {
  "0%": { transform: "scale(1)", opacity: 0.8 },
  "75%, 100%": { transform: "scale(2.4)", opacity: 0 },
});

globalKeyframes("fetch-type", {
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0 0 0 0)" },
});

globalKeyframes("fetch-print", {
  from: { opacity: 0 },
  to: { opacity: 1 },
});

globalKeyframes("fetch-check", {
  from: { opacity: 0, transform: "translateY(-4px)" },
  to: { opacity: 1, transform: "none" },
});

globalKeyframes("fetch-lit", {
  from: { opacity: 0.12 },
  to: { opacity: 1 },
});

globalKeyframes("rack-type", {
  from: { clipPath: "inset(0 100% 0 0)" },
  to: { clipPath: "inset(0 0 0 0)" },
});

globalKeyframes("rack-drop", {
  from: { opacity: 0.3, transform: "translateY(-12px)" },
  to: { opacity: 1, transform: "none" },
});

globalKeyframes("rack-activity", {
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.25 },
});

globalKeyframes("rack-idle", {
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.55 },
});

globalKeyframes("fetch-holo", {
  from: { backgroundPosition: "0% 50%" },
  to: { backgroundPosition: "100% 50%" },
});
