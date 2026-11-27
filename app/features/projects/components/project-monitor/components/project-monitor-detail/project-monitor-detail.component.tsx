import type { ProjectProcess } from "../../../../data/project-processes";
import { ChromeCapture } from "@/components/misc/chrome-capture/chrome-capture.component";
import { LinkArrow } from "@/components/primitives/link-arrow/link-arrow.component";
import * as styles from "./project-monitor-detail.css";

export interface ProjectMonitorDetailProps {
  process: ProjectProcess;
  travel: "next" | "prev" | null;
}

export function ProjectMonitorDetail({ process, travel }: ProjectMonitorDetailProps) {
  const linkLabel = process.status === "source" ? "_SOURCE_" : "_LIVE_";

  return (
    <div className={styles.detailStyle} aria-hidden="true">
      <ChromeCapture key={process.id} src={process.image} sweep />
      <div key={process.id} className={styles.bodyStyle} data-travel={travel ?? undefined}>
        <span className={styles.inspectStyle}>_❯ inspect {process.id}</span>
        <p className={styles.titleStyle}>{process.title}</p>
        <p className={styles.descriptionStyle}>{process.description}</p>
        <p className={styles.stackStyle}>{process.stack}</p>
        <a
          href={process.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          className={styles.linkStyle}
        >
          {linkLabel} <LinkArrow direction="northEast" />
        </a>
      </div>
    </div>
  );
}
