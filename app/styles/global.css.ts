import { globalStyle } from "@vanilla-extract/css";

import { GRAIN_TILE } from "@/components/misc/shaders/grain/grain.shader";

import { dockClearance } from "./dock.css";
import { vars } from "./theme.css";
import "./animations.css";
import { weight } from "./weight";

globalStyle("*, *::before, *::after", {
  boxSizing: "border-box",
});

globalStyle("*", {
  margin: 0,
});

globalStyle("html", {
  scrollPaddingBottom: dockClearance,
  "@media": {
    "(prefers-reduced-motion: no-preference)": {
      scrollBehavior: "smooth",
    },
  },
});

globalStyle("body", {
  lineHeight: 1.5,
  WebkitFontSmoothing: "antialiased",
  backgroundColor: vars.colors.background,
});

globalStyle("html[data-grain] body", {
  backgroundImage: [
    "url(/images/grain-tile@1x.webp)",
    "image-set(url(/images/grain-tile@1x.webp) 1x, url(/images/grain-tile@2x.webp) 2x)",
  ],
  backgroundSize: `${GRAIN_TILE.size}px ${GRAIN_TILE.size}px`,
});

globalStyle("img, picture, video, canvas, svg", {
  display: "block",
  maxWidth: "100%",
});

globalStyle("input, button, textarea, select", {
  font: "inherit",
});

globalStyle("p, h1, h2, h3, h4, h5, h6", {
  overflowWrap: "break-word",
});

globalStyle("p", {
  textWrap: "pretty",
});

globalStyle("h1, h2, h3, h4, h5, h6", {
  textWrap: "balance",
});

globalStyle("html, body", {
  fontFamily: vars.fontFamily.ppNeueMontreal,
  ...weight(vars.fontWeight.normal),
});

// The user agent's bold elements, for WebKit's weight axis (see `weight`). Zero specificity:
globalStyle(":where(h1, h2, h3, h4, h5, h6, b, strong, th)", {
  ...weight(vars.fontWeight.bold),
});

globalStyle(":where(a, button, [tabindex]):where(:focus-visible)", {
  outline: `2px solid ${vars.colors.ring}`,
  outlineOffset: "2px",
  borderRadius: vars.radius.xs,
});

globalStyle("*, *::before, *::after", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      animationDuration: "0.01ms !important",
      animationIterationCount: "1 !important",
      transitionDuration: "0.01ms !important",
    },
  },
});
