interface SubExperience {
  title: string;
  description: string;
  url?: string;
  stack: string[];
}

export interface Experience {
  slug: string;
  company: string;
  role: string;
  start: string;
  end?: string;
  location: string;
  description?: string;
  projects: SubExperience[];
  moreProjects?: boolean;
  stack: string[];
}
