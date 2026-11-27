import type { LabExperiment, LabGroup } from "../../data/labs.types";
import { LAB_GROUPS } from "../../data/labs.types";

export function experimentNumber(position: number): string {
  return `_${String(position + 1).padStart(2, "0")}`;
}

export interface DockEntry {
  experiment: LabExperiment;
  number: string;
  position: number;
  row: number;
}

export interface DockGroup {
  group: LabGroup;
  entries: DockEntry[];
}

export function groupDockEntries(experiments: readonly LabExperiment[]): DockGroup[] {
  let row = 0;
  const groups: DockGroup[] = [];
  for (const group of LAB_GROUPS) {
    const entries: DockEntry[] = [];
    experiments.forEach((experiment, position) => {
      if (experiment.group !== group) return;
      row += 1;
      entries.push({ experiment, number: experimentNumber(position), position, row });
    });
    if (entries.length > 0) groups.push({ group, entries });
  }
  return groups;
}

export interface DockPosition {
  current: number;
  previous?: LabExperiment;
  next?: LabExperiment;
  lit: number;
}

export function dockPosition(
  experiments: readonly LabExperiment[],
  currentSlug: string | undefined,
): DockPosition {
  const current = currentSlug
    ? experiments.findIndex((experiment) => experiment.slug === currentSlug)
    : -1;
  if (current === -1) return { current: -1, lit: 0 };
  const last = experiments.length - 1;
  return {
    current,
    previous: current > 0 ? experiments[current - 1] : undefined,
    next: current < last ? experiments[current + 1] : undefined,
    lit: last > 0 ? current / last : 0,
  };
}

export function stationOffset(position: number, count: number): number {
  return count > 1 ? position / (count - 1) : 0;
}
