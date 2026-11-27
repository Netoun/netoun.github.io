import { motion } from "@styles/motion.css";
import { vars } from "@styles/theme.css";
import { keyframes, style } from "@vanilla-extract/css";

export const uptimeStyle = style({
  flexShrink: 0,
  color: vars.colors.mutedForeground,
  letterSpacing: "0.1em",
  fontVariantNumeric: "tabular-nums",
});

const drumEdge = "0.16em";

export const cellStyle = style({
  display: "inline-block",
  paddingBlock: drumEdge,
  marginBlock: `calc(${drumEdge} * -1)`,
  maskImage: `linear-gradient(to bottom, transparent, #000 calc(${drumEdge} * 1.5), #000 calc(100% - ${drumEdge} * 1.5), transparent)`,
});

const rollUp = keyframes({
  from: { transform: "translateY(100%)" },
});

export const charStyle = style({
  display: "block",
  position: "relative",

  selectors: {
    "&[data-from]": {
      animation: `${rollUp} ${motion.duration.base} ${motion.easing.signature}`,
    },
    "&[data-from]::before": {
      content: "attr(data-from)",
      position: "absolute",
      left: 0,
      bottom: "100%",
    },
  },

  "@media": {
    "(prefers-reduced-motion: reduce)": {
      selectors: {
        "&[data-from]": { animation: "none" },
        "&[data-from]::before": { content: "none" },
      },
    },
  },
});
