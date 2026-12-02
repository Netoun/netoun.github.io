import { style } from "@vanilla-extract/css";
import { vars } from "@styles/theme.css";
import { weight } from "@styles/weight";
import { LINE_HEIGHT, dotoLabel, sheetPx } from "../../cv-sheet-metrics";

export const log = style({
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  margin: 0,
  padding: 0,
  listStyle: "none",
});

const CLIENT_GAP = 6;

const row = {
  display: "grid",
  columnGap: sheetPx(6),
} as const;

export const job = style({
  ...row,
  flexGrow: 1,
  selectors: {
    "&:last-child": { flexGrow: 2 },
  },
  gridTemplateColumns: `${sheetPx(16)} minmax(0, 1fr)`,
});

export const body = style({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  selectors: {
    [`${job}:not(:last-child) > &`]: { paddingBottom: LINE_HEIGHT },
  },
});

export const head = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: sheetPx(10),
  height: LINE_HEIGHT,
});

export const who = style({
  margin: 0,
  minWidth: 0,
  overflow: "hidden",
  fontSize: "inherit",
  ...weight(400),
  lineHeight: LINE_HEIGHT,
  whiteSpace: "nowrap",
});

export const company = style({
  marginRight: sheetPx(4),
  fontSize: sheetPx(15.17),
  ...weight(700),
  letterSpacing: "-0.01em",
});

export const headRef = style({
  ...dotoLabel,
  display: "inline-block",
  marginLeft: sheetPx(6),
  padding: `0 ${sheetPx(5)}`,
  borderRadius: vars.radius.full,
  backgroundColor: `color-mix(in srgb, ${vars.colors.primary} 34%, transparent)`,
  lineHeight: sheetPx(14),
  letterSpacing: "0.08em",
  verticalAlign: "baseline",
});

export const period = style({
  ...dotoLabel,
  flexShrink: 0,
  margin: 0,
  letterSpacing: "0.03em",
  color: vars.colors.mutedForeground,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
});

export const text = style({
  margin: 0,
  textWrap: "pretty",
});

export const clients = style({
  display: "flex",
  flexDirection: "column",
  margin: `${sheetPx(CLIENT_GAP)} 0 0`,
  padding: 0,
  listStyle: "none",
});

export const client = style({
  ...row,
  gridTemplateColumns: `${sheetPx(14)} minmax(0, 1fr)`,
});

// Padding on the text, not a gap on the list: the lane beside it has to run through.
export const clientBody = style({
  minWidth: 0,
  selectors: { [`${client}:not(:last-child) > &`]: { paddingBottom: sheetPx(CLIENT_GAP) } },
});

export const facts = style({
  margin: 0,
  color: vars.colors.mutedForeground,
});

export const clientTitle = style({
  ...weight(600),
});

export const more = style([client, { color: vars.colors.mutedForeground }]);

export const elision = style({
  justifySelf: "center",
  alignSelf: "center",
  width: sheetPx(3),
  height: sheetPx(13.5),
  backgroundImage: `radial-gradient(circle, currentColor 0 ${sheetPx(0.9)}, transparent ${sheetPx(1.05)})`,
  backgroundSize: `${sheetPx(3)} ${sheetPx(4.5)}`,
  backgroundRepeat: "repeat-y",
});
