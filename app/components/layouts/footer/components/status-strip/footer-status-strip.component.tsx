import { LinkArrow } from "@/components/primitives/link-arrow/link-arrow.component";
import * as styles from "./footer-status-strip.css";

export interface FooterStatus {
  host: string;
  routes: number;
  buildDate: string;
  commit: string;
  sourceUrl: string;
}

export interface FooterStatusStripProps {
  status: FooterStatus;
  busy: boolean;
}

const LEDS = ["PWR", "HDD", "LAN", "ERR"] as const;

export function FooterStatusStrip({ status, busy }: FooterStatusStripProps) {
  const build = [
    status.host.toUpperCase(),
    `${status.routes} routes prerendered`.toUpperCase(),
    `BUILD ${status.buildDate}`,
    status.commit.toUpperCase(),
  ].filter(Boolean);

  return (
    <div className={styles.stripStyle}>
      <span className={styles.ledsStyle} aria-hidden="true">
        {LEDS.map((led) => (
          <span key={led} className={styles.ledItemStyle}>
            <span className={styles.ledStyle} data-led={led} data-busy={busy ? "true" : "false"} />
            <span className={styles.ledLabelStyle}>{led}</span>
          </span>
        ))}
      </span>
      <span className={styles.grooveStyle} aria-hidden="true" />
      <p className={styles.buildStyle}>{build.join(" · ")}</p>
      <a
        href={status.sourceUrl}
        className={styles.sourceStyle}
        target="_blank"
        rel="noopener noreferrer"
      >
        Source <LinkArrow direction="northEast" />
      </a>
      <span className={styles.grooveStyle} aria-hidden="true" />
      <p className={styles.copyrightStyle}>
        © {status.buildDate.slice(0, 4)} Netoun. All rights reserved.
      </p>
    </div>
  );
}
