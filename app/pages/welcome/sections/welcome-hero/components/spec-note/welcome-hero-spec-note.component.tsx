import clsx from "clsx";
import type { Ref } from "react";
import type { HeroSpecGroup } from "../../welcome-hero-spec-data";
import { heroSpecGroup, heroSpecShown } from "../../welcome-hero-spec.css";
import * as styles from "./welcome-hero-spec-note.css";

interface WelcomeHeroSpecNoteProps {
  group: HeroSpecGroup;
  lines: readonly string[] | undefined;
  className: string;
  accent?: keyof typeof styles.welcomeHeroSpecNoteAccentStyles;
  liveLine?: { index: number; ref: Ref<HTMLSpanElement> };
}

export function WelcomeHeroSpecNote({
  group,
  lines,
  className,
  accent,
  liveLine,
}: WelcomeHeroSpecNoteProps) {
  if (!lines?.length) return null;

  return (
    <span
      aria-hidden="true"
      className={clsx(
        styles.welcomeHeroSpecNoteStyles,
        heroSpecGroup[group],
        heroSpecShown.flex,
        accent && styles.welcomeHeroSpecNoteAccentStyles[accent],
        className,
      )}
    >
      {lines.map((line, index) => (
        <span
          key={line}
          ref={liveLine?.index === index ? liveLine.ref : undefined}
          className={styles.welcomeHeroSpecNoteLineStyles}
        >
          {line}
        </span>
      ))}
    </span>
  );
}
