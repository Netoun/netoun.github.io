import { style } from "@vanilla-extract/css";
import { heroMorphMedia, heroScrollTimelineSupports } from "../../../../welcome-hero-layout.css";
import { heroRimMorphAnimation } from "../../welcome-hero-scroll-morph.css";

export const glassRimStage = style({
  position: "absolute",
  inset: 0,
  zIndex: 31,
  pointerEvents: "none",

  "@supports": {
    [heroScrollTimelineSupports]: {
      "@media": {
        [heroMorphMedia]: heroRimMorphAnimation,
      },
    },
  },
});

export const glassRimCanvas = style({
  display: "block",
  width: "100%",
  height: "100%",
  opacity: 0,
  selectors: {
    '&[data-ready="true"]': {
      opacity: 1,
    },
  },
  "@media": {
    "(prefers-reduced-motion: no-preference)": {
      transition: "opacity 400ms ease-out",
    },
  },
});
