export interface CvEducation {
  degree: string;
  school: string;
  place: string;
}

export const CV_NAME = "Nicolas Coulonnier";
export const CV_TAGLINE = "Full-stack engineer with a creative front-end.";
export const CV_LEAD =
  "I ship client web apps at Lonestone and build shader, CSS 3D and canvas experiments at netoun.com/labs/.";

export const CV_JOBS: Record<string, string> = {
  lonestone: "Production web apps for healthcare, SaaS and corporate clients.",
  easilys: "Developed and maintained a collective catering management app.",
  sogeti:
    "Innovation pole: a GitFlow tool in React and a machine-learning chatbot for emotion understanding.",
};

export const CV_CLIENTS: Record<string, string> = {
  DigiLog:
    "Lead developer of a platform extracting structured data from traffic regulations: OCR, tool-calling LLM agents, evaluation.",
  Cuevr: "Lead developer of an AI-powered platform for creating commercial proposals.",
  "Mon Rét@b' d'abord":
    "Lead developer of a web app supporting mental health recovery, with self-assessment and wellness tools.",
};

export const CV_FOLDED_CLIENTS: string[] = ["Desoutter"];
export const CV_FOLDED_LEAD = "corporate websites, e.g.";

export const CV_SITE_ONLY_PROJECTS: string[] = ["procedural-map", "nzoth"];

export const CV_PROJECTS: Record<string, string> = {
  "my-website": "My site: machine panels on warm paper, on React Router and Vanilla Extract.",
  treashunt: "Adventure design platform: create challenges and take them on.",
  communile: "Website of a Nantes cooperative running open, convivial places; team of three.",
  "lonestone-boilerplate":
    "Full-stack starter kit for web apps, SaaS and websites, on React and NestJS.",
};

// Client-backed practices first: the sheet prints titles and tools only, without the site's receipts.
export const CV_PRACTICE_ORDER: string[] = ["pipelines", "evals", "llmops", "agents"];

export const CV_EDUCATION: CvEducation[] = [
  { degree: "Master's degree", school: "EPSI", place: "Nantes" },
];
