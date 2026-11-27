import type { LabSource, LabSourceRef } from "./labs.types";

export interface LabLineRange {
  sourceIndex: number;
  from: number;
  to: number;
}

export function resolveSourceRef(
  sources: readonly LabSource[],
  ref: LabSourceRef,
): LabLineRange | undefined {
  const sourceIndex = sources.findIndex((source) => source.label === ref.source);
  if (sourceIndex === -1) return undefined;

  const lines = sources[sourceIndex].code.split("\n");
  const fromIndex = lines.findIndex((line) => line.includes(ref.from));
  if (fromIndex === -1) return undefined;

  const to = ref.to;
  if (to === undefined) return { sourceIndex, from: fromIndex + 1, to: fromIndex + 1 };

  const offset = lines.slice(fromIndex).findIndex((line) => line.includes(to));
  if (offset === -1) return undefined;
  return { sourceIndex, from: fromIndex + 1, to: fromIndex + offset + 1 };
}

export function formatLineRange({ from, to }: LabLineRange): string {
  return from === to ? `L${from}` : `L${from}–${to}`;
}

export interface LabTextPart {
  text: string;
  code: boolean;
}

export function splitCode(body: string): LabTextPart[] {
  return body
    .split("`")
    .map((text, index) => ({ text, code: index % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}
