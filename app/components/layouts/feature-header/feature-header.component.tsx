import { animate } from "animejs";
import { createContext, useEffect, useMemo, useRef, use } from "react";
import { Glyph } from "@/components/primitives/glyph/glyph.component";
import * as styles from "./feature-header.css";

type AccentVariant = "primary" | "secondary" | "tertiary";
type TitleSize = "sm" | "md" | "lg";
type HeaderVariant = "section" | "page";

interface FeatureHeaderContextValue {
  variant: AccentVariant;
  headerVariant: HeaderVariant;
}

const FeatureHeaderContext = createContext<FeatureHeaderContextValue>({
  variant: "primary",
  headerVariant: "section",
});

interface FeatureHeaderProps {
  children: React.ReactNode;
  variant?: AccentVariant;
  as?: HeaderVariant;
  index?: number;
}

export function FeatureHeader({
  children,
  variant = "primary",
  as = "section",
  index,
}: FeatureHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (as !== "page") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = containerRef.current;
    if (!container) return;
    const animation = animate(container, {
      opacity: [0, 1],
      translateY: [20, 0],
      ease: "outQuad",
      duration: 600,
    });
    return () => {
      animation.cancel();
    };
  }, [as]);

  const contextValue = useMemo(() => ({ variant, headerVariant: as }), [variant, as]);

  return (
    <FeatureHeaderContext.Provider value={contextValue}>
      <div ref={containerRef} className={styles.containerStyle({ variant: as })}>
        {index !== undefined && (
          <span className={styles.indexStyle} data-reveal-item aria-hidden="true">
            _{String(index).padStart(2, "0")} /
          </span>
        )}
        {children}
      </div>
    </FeatureHeaderContext.Provider>
  );
}

interface FeatureHeaderTitleProps {
  children: string;
  size?: TitleSize;
}

export function FeatureHeaderTitle({ children, size = "lg" }: FeatureHeaderTitleProps) {
  const { variant, headerVariant } = use(FeatureHeaderContext);

  const Tag = headerVariant === "page" ? "h1" : "h2";

  return (
    <Tag className={styles.titleStyle({ size })} data-reveal-item>
      <Glyph className={styles.prefixStyle({ variant })}>_❯</Glyph>
      {children}
    </Tag>
  );
}

interface FeatureHeaderDescriptionProps {
  children: string;
}

export function FeatureHeaderDescription({ children }: FeatureHeaderDescriptionProps) {
  return (
    <p className={styles.descriptionStyle} data-reveal-item>
      {children}
    </p>
  );
}
