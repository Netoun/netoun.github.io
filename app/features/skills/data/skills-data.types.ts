export type StackDomain = "frontend" | "backend" | "creative" | "systems" | "tooling";

export interface Practice {
  id: string;
  title: string;
  body: string;
  withLabel: "works with" | "built with";
  with: string[];
  receipt: {
    text: string;
    href?: string;
  };
}

export interface EvidenceSource {
  kind: "project" | "job" | "lab";
  label: string;
  tags: string[];
}

export interface SitePackages {
  dependencies: string[];
  packageManager: string;
}

export interface Receipt {
  projects: string[];
  jobs: string[];
  labs: string[];
  site: string | null;
}

export interface StackTool {
  name: string;
  receipt: Receipt;
}

export interface StackGroup {
  domain: StackDomain;
  tools: StackTool[];
}

export interface FetchPart {
  text: string;
  tone?: "strong" | "muted" | "role";
}

export interface FetchLine {
  key: string;
  parts: FetchPart[];
}
