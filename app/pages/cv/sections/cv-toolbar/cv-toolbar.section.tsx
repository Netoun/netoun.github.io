import { Link } from "react-router";
import { Glyph } from "@/components/primitives/glyph/glyph.component";
import { RESUME_FILES, resumeHref } from "@/features/site/data/resume.data";
import { CV_COPY, CV_LOCALES, CV_PATHS, type CvLocale } from "../../data/cv-copy.data";
import * as styles from "./cv-toolbar.css";

const LANGUAGE_NAMES: Record<CvLocale, string> = { en: "English", fr: "Français" };

interface CvToolbarSectionProps {
  locale: CvLocale;
}

export function CvToolbarSection({ locale }: CvToolbarSectionProps) {
  const copy = CV_COPY[locale];

  return (
    <div className={styles.toolbar}>
      <nav aria-label="Breadcrumb">
        <ol className={styles.path}>
          <li>
            <Link to="/" className={styles.link}>
              <Glyph>❮</Glyph>
              netoun.com
            </Link>
          </li>
          <li>
            <span className={styles.separator} aria-hidden="true">
              /
            </span>
            <span className={styles.current} aria-current="page">
              cv
            </span>
          </li>
        </ol>
      </nav>
      <div className={styles.actions}>
        <nav aria-label={copy.language}>
          <ul className={styles.path}>
            {CV_LOCALES.map((entry, index) => (
              <li key={entry}>
                {index > 0 && (
                  <span className={styles.separator} aria-hidden="true">
                    |
                  </span>
                )}
                {entry === locale ? (
                  <span className={styles.active} lang={entry} aria-current="true">
                    {entry}
                  </span>
                ) : (
                  <Link
                    to={CV_PATHS[entry]}
                    className={styles.link}
                    lang={entry}
                    hrefLang={entry}
                    aria-label={LANGUAGE_NAMES[entry]}
                  >
                    {entry}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <a href={resumeHref(locale)} download={RESUME_FILES[locale]} className={styles.link}>
          {copy.download} <Glyph>↓</Glyph>
        </a>
      </div>
    </div>
  );
}
