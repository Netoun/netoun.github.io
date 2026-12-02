import { buildCvMeta } from "../data/cv-seo";
import { CvSheetSection } from "../sections/cv-sheet/cv-sheet.section";
import { CvToolbarSection } from "../sections/cv-toolbar/cv-toolbar.section";
import * as styles from "./cv.page.css";

export function meta() {
  return buildCvMeta("fr");
}

// The document is English (`<html lang="en">`): this page says its own language.
export default function CvFrPage() {
  return (
    <main className={styles.page} lang="fr">
      <CvToolbarSection locale="fr" />
      <CvSheetSection locale="fr" />
    </main>
  );
}
