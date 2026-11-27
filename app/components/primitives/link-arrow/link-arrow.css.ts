import { motion } from "@styles/motion.css";
import { styleVariants } from "@vanilla-extract/css";

const lean = {
  east: "translateX(0.2em)",
  northEast: "translate(0.15em, -0.15em)",
  south: "translateY(0.2em)",
};

export const linkArrowStyles = styleVariants(lean, (transform) => ({
  display: "inline-block",
  transition: `transform ${motion.duration.base} ${motion.easing.signature}`,

  selectors: {
    "a:focus-visible &": { transform },
  },

  "@media": {
    "(hover: hover)": {
      selectors: {
        "a:hover &": { transform },
      },
    },
    "(prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  },
}));
