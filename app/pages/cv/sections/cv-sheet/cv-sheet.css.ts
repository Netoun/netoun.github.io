import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { BODY_SIZE, LINE_HEIGHT, SHEET_HEIGHT, SHEET_WIDTH, sheetPx } from "./cv-sheet-metrics";

export const frame = style({
  display: "flex",
  justifyContent: "center",
  "@media": {
    print: { display: "block" },
  },
});

export const sheet = style({
  containerType: "inline-size",
  width: `min(100%, ${SHEET_WIDTH}px)`,
  aspectRatio: `${SHEET_WIDTH} / ${SHEET_HEIGHT}`,
  overflow: "hidden",
  backgroundColor: "white",
  color: vars.colors.foreground,
  boxShadow: vars.boxShadow.restCard,
  "@media": {
    print: {
      width: "100%",
      height: "calc(297mm - 1px)",
      aspectRatio: "auto",
      boxShadow: "none",
      breakInside: "avoid",
    },
  },
});

export const page = style({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  padding: `${sheetPx(36)} ${sheetPx(48)} ${sheetPx(30)}`,
  fontFamily: vars.fontFamily.ppNeueMontreal,
  fontSize: BODY_SIZE,
  lineHeight: LINE_HEIGHT,
});

export const rule = style({
  height: 1,
  margin: `${sheetPx(16)} 0`,
  backgroundColor: vars.colors.cardBorder,
});

export const columns = style({
  display: "grid",
  gridTemplateColumns: `minmax(0, 1fr) ${sheetPx(232)}`,
  columnGap: sheetPx(28),
});

export const column = style({
  display: "flex",
  flexDirection: "column",
  gap: sheetPx(22),
});

export const block = style({
  display: "flex",
  flexDirection: "column",
  gap: sheetPx(10),
});

export const pointer = style({
  marginTop: "auto",
  paddingTop: sheetPx(16),
});
