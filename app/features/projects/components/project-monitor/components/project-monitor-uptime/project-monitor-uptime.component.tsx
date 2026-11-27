import {
  formatUptime,
  uptimeCells,
  useSessionUptime,
} from "../../../../hooks/use-session-uptime.hook";
import * as styles from "./project-monitor-uptime.css";

export interface ProjectMonitorUptimeProps {
  isTicking: boolean;
}

export function ProjectMonitorUptime({ isTicking }: ProjectMonitorUptimeProps) {
  const { seconds, previous } = useSessionUptime(isTicking);
  const cells = uptimeCells(formatUptime(seconds), formatUptime(previous));

  return (
    <span className={styles.uptimeStyle}>
      UP{" "}
      {cells.map((cell) => (
        <span key={cell.place} className={styles.cellStyle}>
          <span key={cell.char} className={styles.charStyle} data-from={cell.from}>
            {cell.char}
          </span>
        </span>
      ))}
    </span>
  );
}
