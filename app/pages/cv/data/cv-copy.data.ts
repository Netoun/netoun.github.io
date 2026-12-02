import type { DurationUnits } from "@/features/experiences/data/experience-log";
import type { ResumeLocale } from "@/features/site/data/resume.data";
import type { StackDomain } from "@/features/skills/data/skills-data.types";

export type CvLocale = ResumeLocale;

export const CV_LOCALES: CvLocale[] = ["en", "fr"];

export const CV_PATHS: Record<CvLocale, string> = { en: "/cv/", fr: "/cv/fr/" };

export interface CvEducation {
  degree: string;
  school: string;
  place: string;
}

export interface CvCopy {
  tagline: string;
  lead: string;
  jobs: Record<string, string>;
  clients: Record<string, string>;
  // Facts from Nicolas, orders of magnitude only: no client business figure belongs here.
  clientFacts: Record<string, string[]>;
  foldedLead: string;
  moreClients: string;
  projects: Record<string, string>;
  // Where the site's tool list says little without the practice's body, the sheet names what is done.
  practiceWith: Record<string, string[]>;
  education: CvEducation[];
  languages: string[];
  sections: {
    experience: string;
    projects: string;
    stack: string;
    practices: string;
    education: string;
  };
  domains: Record<StackDomain, string>;
  contacts: { location: string; since: string };
  download: string;
  language: string;
  stackOf: (company: string) => string;
  moreOn: (host: string) => string;
  pointer: (labs: number) => string;
  // What the site's own data says in English, said again: a locale that reads English leaves these out.
  roles?: Record<string, string>;
  practiceTitles?: Record<string, string>;
  dates?: { month: (yearMonth: string) => string; now: string; units: DurationUnits };
}

export const CV_NAME = "Nicolas Coulonnier";

export const CV_FOLDED_CLIENTS: string[] = ["Desoutter"];

export const CV_SITE_ONLY_PROJECTS: string[] = ["procedural-map", "nzoth"];

export const CV_PROJECT_TITLES: Record<string, string> = { "my-website": "netoun.com" };

// Practices rather than tools (the first three), and languages last used at Sogeti.
export const CV_SITE_ONLY_TOOLS: string[] = ["Monorepos", "Queues", "Streaming", "Rust", "Python"];

// Client-backed practices first: the sheet prints titles and tools only, without the site's receipts.
export const CV_PRACTICE_ORDER: string[] = ["pipelines", "evals", "llmops", "agents"];

const DEGREE = "Mastère Expert en Informatique et Système d'Information";

export const CV_COPY: Record<CvLocale, CvCopy> = {
  en: {
    tagline: "Full-stack engineer with a creative front-end.",
    lead: "Lead dev at Lonestone",
    jobs: {
      lonestone: "Production web apps for healthcare, SaaS and corporate clients.",
      easilys: "Developed and maintained a collective catering management app.",
      sogeti:
        "Innovation pole: a GitFlow tool in React and a machine-learning chatbot for emotion understanding.",
    },
    clients: {
      DigiLog:
        "Lead developer of a platform extracting structured data from traffic regulations: OCR, tool-calling LLM agents, evaluation.",
      Cuevr: "Lead developer of an AI-powered platform for creating commercial proposals.",
      "Mon Rét@b' d'abord":
        "Lead developer of a web app supporting mental health recovery, with self-assessment and wellness tools.",
    },
    clientFacts: {
      DigiLog: ["Team of 4", "in production"],
      Cuevr: ["Team of 4", "in production"],
      "Mon Rét@b' d'abord": ["In production for years", "hospital-hosted private servers"],
    },
    foldedLead: "corporate websites, e.g.",
    moreClients: "more client work, not listed",
    projects: {
      "my-website":
        "This site: live WebGL, CSS 3D and canvas Labs with their source, on React Router and Vanilla Extract.",
      treashunt: "Adventure design platform: create challenges and take them on.",
      communile: "Website of a Nantes cooperative running open, convivial places; team of three.",
      "lonestone-boilerplate":
        "Full-stack starter kit for web apps, SaaS and websites, on React and NestJS.",
    },
    practiceWith: {
      evals: ["ground truth datasets", "accuracy per field", "Langfuse"],
    },
    education: [{ degree: DEGREE, school: "EPSI", place: "Nantes" }],
    languages: ["French (native)", "English"],
    sections: {
      experience: "Experience",
      projects: "Projects",
      stack: "Stack",
      practices: "Agents & LLM",
      education: "Education & languages",
    },
    domains: {
      frontend: "Frontend",
      backend: "Backend",
      creative: "Creative",
      systems: "Systems & AI",
      tooling: "Tooling",
    },
    contacts: { location: "Location", since: "since" },
    download: "Download PDF",
    language: "Language",
    stackOf: (company) => `${company} stack`,
    moreOn: (host) => `More on ${host}`,
    pointer: (labs) =>
      `More on the site: the full work log, the source code and ${labs} live Labs.`,
  },
  // Drafted from the English sheet; Nicolas reviews the wording.
  fr: {
    tagline: "Ingénieur full-stack au front-end créatif.",
    lead: "Lead dev chez Lonestone",
    jobs: {
      lonestone: "Applications web en production pour des clients santé, SaaS et corporate.",
      easilys:
        "Développement et maintenance d'une application de gestion de restauration collective.",
      sogeti:
        "Pôle innovation : un outil GitFlow en React et un chatbot de compréhension des émotions par machine learning.",
    },
    clients: {
      DigiLog:
        "Lead developer d'une plateforme d'extraction de données structurées à partir de réglementations de circulation : OCR, agents LLM avec tool calling, évaluation.",
      Cuevr:
        "Lead developer d'une plateforme assistée par IA pour créer des propositions commerciales.",
      "Mon Rét@b' d'abord":
        "Lead developer d'une application web d'aide au rétablissement en santé mentale, avec auto-évaluation et outils de bien-être.",
    },
    clientFacts: {
      DigiLog: ["Équipe de 4", "en production"],
      Cuevr: ["Équipe de 4", "en production"],
      "Mon Rét@b' d'abord": ["En production depuis des années", "serveurs privés d'hôpitaux"],
    },
    foldedLead: "sites corporate, dont",
    moreClients: "autres projets clients non listés",
    projects: {
      "my-website":
        "Ce site : des Labs WebGL, CSS 3D et canvas en ligne avec leur source, sur React Router et Vanilla Extract.",
      treashunt: "Plateforme de création d'aventures : créer des défis et les relever.",
      communile:
        "Site d'une coopérative nantaise qui anime des lieux ouverts et conviviaux ; équipe de trois.",
      "lonestone-boilerplate":
        "Starter kit full-stack pour applications web, SaaS et sites, sur React et NestJS.",
    },
    practiceWith: {
      evals: ["jeux de données de référence", "précision par champ", "Langfuse"],
    },
    education: [{ degree: DEGREE, school: "EPSI", place: "Nantes" }],
    languages: ["Français (natif)", "Anglais"],
    sections: {
      experience: "Expérience",
      projects: "Projets",
      stack: "Stack",
      practices: "Agents & LLM",
      education: "Formation & langues",
    },
    domains: {
      frontend: "Frontend",
      backend: "Backend",
      creative: "Créatif",
      systems: "Systèmes & IA",
      tooling: "Outillage",
    },
    contacts: { location: "Lieu", since: "depuis" },
    download: "Télécharger le PDF",
    language: "Langue",
    stackOf: (company) => `Stack ${company}`,
    moreOn: (host) => `Plus sur ${host}`,
    pointer: (labs) =>
      `Plus sur le site : le journal de travail complet, le code source et ${labs} Labs en ligne.`,
    roles: {
      lonestone: "Ingénieur full-stack",
      easilys: "Ingénieur full-stack",
      sogeti: "Alternance",
    },
    practiceTitles: {
      pipelines: "Pipelines LLM avec tool calling",
      evals: "Évaluation de LLM",
      agents: "Workflow agentique",
    },
    dates: {
      // "2021-07" reads "07/2021", the form French résumés use.
      month: (yearMonth) => yearMonth.split("-").toReversed().join("/"),
      now: "AUJ.",
      units: { year: "A", month: "M" },
    },
  },
};
