import { style, styleVariants } from "@vanilla-extract/css";
import { laneColors } from "@/features/experiences/components/experience-log/experience-log.css";
import { LINE_HEIGHT, sheetPx } from "../../cv-sheet-metrics";

export const lane = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

export const domain = styleVariants(laneColors, (color) => ({ color }));

export const node = style({
  flexShrink: 0,
  width: sheetPx(9),
  height: LINE_HEIGHT,
  fill: "currentColor",
});

export const line = style({
  flexGrow: 1,
  width: sheetPx(3),
  backgroundImage: `radial-gradient(circle, currentColor 0 ${sheetPx(0.9)}, transparent ${sheetPx(1.05)})`,
  backgroundSize: `${sheetPx(3)} ${sheetPx(2.9)}`,
  backgroundPosition: "center top",
  backgroundRepeat: "repeat-y",
  selectors: {
    "[data-root] > &": { visibility: "hidden" },
  },
});
