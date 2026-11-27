import * as styles from "./tail-arrow-icon.css";

export function TailArrowIcon() {
  return (
    <svg
      className={styles.tailArrowIconStyles}
      viewBox="0 0 28 12"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1.5 1.5 6 6l-4.5 4.5M6 6h20M11.5 2v8M16.5 1.5 21 6l-4.5 4.5M21.5 1.5 26 6l-4.5 4.5" />
    </svg>
  );
}
