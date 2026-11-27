import { Fragment } from "react";
import type { CvProject } from "../../../../data/cv-sheet.data";
import * as styles from "./cv-sheet-processes.css";

const STATUS_LABEL = { live: "LIVE", source: "SRC" } as const;

function BreakableAddress({ address }: { address: string }) {
  const segments = address.split("/");
  return segments.map((segment, index) => (
    <Fragment key={segments.slice(0, index + 1).join("/")}>
      {index > 0 && (
        <>
          /<wbr />
        </>
      )}
      {segment}
    </Fragment>
  ));
}

interface CvSheetProcessesProps {
  projects: CvProject[];
}

export function CvSheetProcesses({ projects }: CvSheetProcessesProps) {
  return (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <li key={project.slug} className={styles.process}>
          <div className={styles.head}>
            <h3 className={styles.title}>{project.title}</h3>
            <span className={styles.status}>
              <span className={styles.leds[project.status]} aria-hidden="true" />
              {STATUS_LABEL[project.status]}
            </span>
          </div>
          <p className={styles.text}>{project.text}</p>
          <p className={styles.foot}>
            <a href={project.url} className={styles.address}>
              <BreakableAddress address={project.address} />
              {"\u00a0↗"}
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}
