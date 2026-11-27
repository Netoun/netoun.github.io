import type { ReactNode } from "react";
import * as styles from "./labs-screen.css";

export function LabsScreen({ children }: { children: ReactNode }) {
  return <div className={styles.screen}>{children}</div>;
}
