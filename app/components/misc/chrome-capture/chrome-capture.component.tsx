import clsx from "clsx";
import type { ReactNode } from "react";
import * as styles from "./chrome-capture.css";

export interface ChromeCaptureProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  fit?: "cover" | "contain";
  size?: "md" | "sm";
  className?: string;
  screenClassName?: string;
  sweep?: boolean;
  children?: ReactNode;
  xray?: boolean;
}

export function ChromeCapture({
  src,
  alt = "",
  width = 1350,
  height = 760,
  fit = "cover",
  size = "md",
  className,
  screenClassName,
  sweep = false,
  children,
  xray = false,
}: ChromeCaptureProps) {
  return (
    <span
      className={clsx(styles.captureStyle, className)}
      data-size={size}
      data-xray={xray || undefined}
    >
      <span className={clsx(styles.frameStyle, screenClassName)}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={styles.imageStyle}
          data-fit={fit}
        />
        {children}
        <span className={clsx(styles.glintStyle, sweep && styles.sweepStyle)} aria-hidden="true" />
      </span>
    </span>
  );
}
