import type { ComponentType } from "react";
import type { ExperimentSlug } from "./experiment-slugs";

export type LabGroup = "3D CSS" | "CSS" | "HUD" | "Shaders" | "Scroll" | "SVG";

export type LabAccent = "primary" | "secondary" | "tertiary";

export type LabSourceRole = "technique" | "styles" | "demo";

export interface LabSource {
  label: string;
  code: string;
  lang: string;
  path: string;
  role: LabSourceRole;
}

export interface LabSourceRef {
  source: string;
  from: string;
  to?: string;
}

export interface LabNote {
  lead: string;
  body: string;
  refs?: LabSourceRef[];
}

export interface LabManual {
  name: string;
  how: LabNote[];
  cost: LabNote[];
  seeAlso?: { slug: ExperimentSlug; text: string }[];
}

export interface LabExperiment {
  slug: ExperimentSlug;
  title: string;
  description: string;
  tags: string[];
  group: LabGroup;
  accent: LabAccent;
  engine: string;
  xray?: boolean;
  Demo: ComponentType;
  sources: LabSource[];
  manual?: LabManual;
}

export const LAB_GROUPS: LabGroup[] = ["3D CSS", "CSS", "HUD", "Shaders", "Scroll", "SVG"];
