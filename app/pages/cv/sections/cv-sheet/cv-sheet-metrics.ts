import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";

export const SHEET_WIDTH = 794;
export const SHEET_HEIGHT = 1123;

export function sheetPx(px: number): string {
  return `calc(${px} * 100cqi / ${SHEET_WIDTH})`;
}

export const BODY_SIZE = sheetPx(14);
export const LINE_HEIGHT = sheetPx(19);

export const dotoLabel = {
  fontFamily: vars.fontFamily.doto,
  ...weight(800),
  fontSize: sheetPx(12),
  letterSpacing: "0.04em",
} as const;

export const promptColor = `color-mix(in srgb, ${vars.colors.primary} 50%, ${vars.colors.foreground})`;

const NO_BREAK_SPACE = String.fromCodePoint(0xa0);

export function joinTools(tools: string[]): string {
  return tools.map((tool) => tool.replaceAll(" ", NO_BREAK_SPACE)).join(`${NO_BREAK_SPACE}· `);
}
