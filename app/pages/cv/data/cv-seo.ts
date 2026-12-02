import { SITE_URL } from "@/features/site/data/site";
import { CV_PATHS, type CvLocale } from "./cv-copy.data";

const META: Record<CvLocale, { title: string; description: string }> = {
  en: {
    title: "Netoun - CV",
    description:
      "Nicolas Coulonnier's résumé on one page: full-stack engineer with a creative front-end, in Nantes, built from this site's own data.",
  },
  fr: {
    title: "Netoun - CV (FR)",
    description:
      "Le CV de Nicolas Coulonnier en une page : ingénieur full-stack au front-end créatif, à Nantes, généré depuis les données de ce site.",
  },
};

export function buildCvMeta(locale: CvLocale) {
  const { title, description } = META[locale];
  const url = `${SITE_URL}${CV_PATHS[locale]}`;
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "noindex, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { tagName: "link", rel: "canonical", href: url },
  ];
}
