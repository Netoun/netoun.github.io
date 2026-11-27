import { SITE_URL } from "@/features/site/data/site";
import type { LabExperiment } from "./labs.types";

const LABS_DESCRIPTION =
  "An interactive playground of the 3D, canvas and shader experiments powering netoun.com — live demos with their source code.";

export type MetaDescriptor =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string }
  | { tagName: "link"; rel: string; href: string };

export function buildExperimentMeta(experiment: LabExperiment): MetaDescriptor[] {
  const url = `${SITE_URL}/labs/${experiment.slug}/`;
  const title = `${experiment.title} · ${experiment.group} — Netoun Labs`;

  return [
    { title },
    { name: "description", content: experiment.description },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: experiment.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: experiment.description },
    { tagName: "link", rel: "canonical", href: url },
  ];
}

export function buildLabsIndexMeta(): MetaDescriptor[] {
  const url = `${SITE_URL}/labs/`;
  const title = "Netoun - Labs";

  return [
    { title },
    { name: "description", content: LABS_DESCRIPTION },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: LABS_DESCRIPTION },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: LABS_DESCRIPTION },
    { tagName: "link", rel: "canonical", href: url },
  ];
}
