import { buildCvMeta } from "../data/cv-seo";
import { CvSheetSection } from "../sections/cv-sheet/cv-sheet.section";
import { CvToolbarSection } from "../sections/cv-toolbar/cv-toolbar.section";
import * as styles from "./cv.page.css";

export function meta() {
  return buildCvMeta("en");
}

export default function CvPage() {
  return (
    <main className={styles.page}>
      <CvToolbarSection locale="en" />
      <CvSheetSection locale="en" />
    </main>
  );
}
