export const RESUME_FILES = {
  en: "nicolas-coulonnier-cv.pdf",
  fr: "nicolas-coulonnier-cv-fr.pdf",
} as const;

export type ResumeLocale = keyof typeof RESUME_FILES;

export function resumeHref(locale: ResumeLocale): string {
  return `/${RESUME_FILES[locale]}`;
}

// The site is in English: its own links download the English sheet.
export const RESUME_HREF = resumeHref("en");

export const RESUME_IS_PUBLISHED: boolean = true;
