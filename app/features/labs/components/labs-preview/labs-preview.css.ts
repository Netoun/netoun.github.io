import { createVar, style } from "@vanilla-extract/css";

export const previewScale = createVar();

export const STAGE_WIDTH = 760;
export const STAGE_HEIGHT = 384;

export const boxStyle = style({
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  pointerEvents: "none",
});

export const viewportStyle = style({
  position: "absolute",
  top: "50%",
  left: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "none",
  width: `${STAGE_WIDTH}px`,
  height: `${STAGE_HEIGHT}px`,
  transform: `translate(-50%, -50%) scale(${previewScale})`,
  vars: { [previewScale]: "0" },
});
