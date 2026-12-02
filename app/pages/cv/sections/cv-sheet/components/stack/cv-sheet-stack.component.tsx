import type { CvStackGroup } from "../../../../data/cv-sheet.data";
import { joinTools } from "../../cv-sheet-metrics";
import * as styles from "./cv-sheet-stack.css";

interface CvSheetStackProps {
  groups: CvStackGroup[];
}

export function CvSheetStack({ groups }: CvSheetStackProps) {
  return (
    <dl className={styles.groups}>
      {groups.map((group) => (
        <div key={group.domain}>
          <dt className={styles.meterRow}>
            <span>{group.label}</span>
            <span className={styles.meters[group.domain]} aria-hidden="true" />
          </dt>
          <dd className={styles.tools}>{joinTools(group.tools)}</dd>
        </div>
      ))}
    </dl>
  );
}
