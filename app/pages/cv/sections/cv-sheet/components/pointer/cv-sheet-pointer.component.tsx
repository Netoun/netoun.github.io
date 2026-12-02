import { SITE_URL } from "@/features/site/data/site";
import { CvSheetPrompt } from "../prompt/cv-sheet-prompt.component";
import * as styles from "./cv-sheet-pointer.css";

interface CvSheetPointerProps {
  label: string;
  text: string;
  className?: string;
}

export function CvSheetPointer({ label, text, className }: CvSheetPointerProps) {
  const host = new URL(SITE_URL).hostname;

  return (
    <section className={className} aria-label={label}>
      <div className={styles.pointer}>
        <a href={`${SITE_URL}/`} className={styles.command}>
          <CvSheetPrompt className={styles.prompt} />
          <span>open {host}</span>
          <span className={styles.cursor} aria-hidden="true" />
        </a>
        <p className={styles.text}>{text}</p>
      </div>
    </section>
  );
}
