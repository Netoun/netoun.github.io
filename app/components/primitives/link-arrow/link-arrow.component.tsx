import clsx from "clsx";
import * as styles from "./link-arrow.css";

const ARROWS = { east: "→", northEast: "↗", south: "↓" } as const;

export type LinkArrowDirection = keyof typeof ARROWS;

export interface LinkArrowProps {
  direction: LinkArrowDirection;
  className?: string;
}

export function LinkArrow({ direction, className }: LinkArrowProps) {
  return (
    <span className={clsx(styles.linkArrowStyles[direction], className)} aria-hidden="true">
      {ARROWS[direction]}
    </span>
  );
}
