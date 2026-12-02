import { style, styleVariants } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { laneColors } from "@/features/experiences/components/experience-log/experience-log.css";
import { dotoLabel, sheetPx } from "../../cv-sheet-metrics";

export const groups = style({
  display: "flex",
  flexDirection: "column",
  gap: sheetPx(6),
  margin: 0,
});

export const meterRow = style({
  ...dotoLabel,
  display: "grid",
  gridTemplateColumns: `${sheetPx(100)} minmax(0, 1fr)`,
  alignItems: "center",
  columnGap: sheetPx(6),
  margin: 0,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
});

// One length for every domain: the bar carries the domain's colour, not a level.
const meter = style({
  height: sheetPx(8),
});

export const meters = styleVariants(
  { ...laneColors, tooling: vars.colors.mutedForeground },
  (color) => [
    meter,
    {
      backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 ${sheetPx(3)}, transparent ${sheetPx(3)} ${sheetPx(5)})`,
    },
  ],
);

export const tools = style({
  margin: 0,
  textWrap: "pretty",
});
