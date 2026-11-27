import clsx from "clsx";
import { Link } from "react-router";
import { useWelcomeHeroSpec } from "../../hooks/use-welcome-hero-spec.hook";
import { heroSpecGroup } from "../../welcome-hero-spec.css";
import { WelcomeHeroContactHoverCard } from "../contact-hover-card/welcome-hero-contact-hover-card.component";
import { WelcomeHeroSpecNote } from "../spec-note/welcome-hero-spec-note.component";
import { WelcomeHeroSpecSwatches } from "../spec-swatches/welcome-hero-spec-swatches.component";
import * as styles from "./welcome-hero-section-content.css";
import { Glyph } from "@/components/primitives/glyph/glyph.component";
import { LinkArrow } from "@/components/primitives/link-arrow/link-arrow.component";

export function WelcomeHeroSectionContent() {
  const spec = useWelcomeHeroSpec();

  return (
    <div className={styles.welcomeContentStyle}>
      <div className={clsx(styles.welcomeHeadingBlockStyles, heroSpecGroup.heading)}>
        <h1 className={styles.welcomeHeadingStyles} data-spec-target="heading">
          Hi, I&apos;m Nicolas.
          <br />
          Full-stack engineer
          <br />
          with a creative <span className={styles.welcomeHeadingNowrapStyles}>front-end</span>.
        </h1>
        <WelcomeHeroSpecNote
          group="heading"
          lines={spec?.heading}
          className={styles.welcomeHeadingNoteStyles}
          accent="mint"
        />
      </div>

      <div className={clsx(styles.welcomeDescriptionBlockStyles, heroSpecGroup.lead)}>
        <p className={styles.welcomeDescriptionStyles} data-spec-target="lead">
          <Glyph>
            <b>_</b>❯
          </Glyph>{" "}
          I ship client web apps at{" "}
          <a
            className={styles.welcomeLinkStyles}
            href="https://www.lonestone.io"
            target="_blank"
            rel="noreferrer"
          >
            Lonestone
          </a>{" "}
          with TypeScript, React and NestJS, and build the shader, CSS 3D and canvas experiments in
          the Labs, source included.
          <Glyph className={styles.welcomeDescriptionCursorStyles}>▐</Glyph>
        </p>
        <WelcomeHeroSpecNote
          group="lead"
          lines={spec?.lead}
          className={styles.welcomeDescriptionNoteStyles}
        />
      </div>

      <div className={styles.welcomeActionsStyles}>
        <WelcomeHeroContactHoverCard />
        <Link to="/labs/" className={styles.welcomeLabsLinkStyles}>
          Explore the Labs <LinkArrow direction="east" />
        </Link>
        <WelcomeHeroSpecNote
          group="cta"
          lines={spec?.cta}
          className={styles.welcomeActionsNoteStyles}
          accent="gold"
        />
      </div>

      <WelcomeHeroSpecSwatches />
    </div>
  );
}
