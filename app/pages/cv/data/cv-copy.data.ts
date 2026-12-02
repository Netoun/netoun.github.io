export interface CvEducation {
  degree: string;
  school: string;
  place: string;
}

export const CV_NAME = "Nicolas Coulonnier";
export const CV_TAGLINE = "Full-stack engineer with a creative front-end.";
export const CV_LEAD = "Lead dev at Lonestone";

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

// Facts from Nicolas, orders of magnitude only: no client business figure belongs here.
export const CV_CLIENT_FACTS: Record<string, string[]> = {
  DigiLog: ["Team of 4", "in production"],
  Cuevr: ["Team of 4", "in production"],
  "Mon Rét@b' d'abord": ["In production for years", "hospital-hosted private servers"],
};

export const CV_FOLDED_CLIENTS: string[] = ["Desoutter"];
export const CV_FOLDED_LEAD = "corporate websites, e.g.";

export const CV_SITE_ONLY_PROJECTS: string[] = ["procedural-map", "nzoth"];

export const CV_PROJECT_TITLES: Record<string, string> = { "my-website": "netoun.com" };

export const CV_PROJECTS: Record<string, string> = {
  "my-website":
    "This site: live WebGL, CSS 3D and canvas Labs with their source, on React Router and Vanilla Extract.",
  treashunt: "Adventure design platform: create challenges and take them on.",
  communile: "Website of a Nantes cooperative running open, convivial places; team of three.",
  "lonestone-boilerplate":
    "Full-stack starter kit for web apps, SaaS and websites, on React and NestJS.",
};

// Practices rather than tools (the first three), and languages last used at Sogeti.
export const CV_SITE_ONLY_TOOLS: string[] = ["Monorepos", "Queues", "Streaming", "Rust", "Python"];

// Client-backed practices first: the sheet prints titles and tools only, without the site's receipts.
export const CV_PRACTICE_ORDER: string[] = ["pipelines", "evals", "llmops", "agents"];

// Where the site's tool list says little without the practice's body, the sheet names what is done.
export const CV_PRACTICE_WITH: Record<string, string[]> = {
  evals: ["ground truth datasets", "accuracy per field", "Langfuse"],
};

export const CV_EDUCATION: CvEducation[] = [
  {
    degree: "Mastère Expert en Informatique et Système d'Information",
    school: "EPSI",
    place: "Nantes",
  },
];

export const CV_LANGUAGES: string[] = ["French (native)", "English"];
