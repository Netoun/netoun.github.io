import clsx from "clsx";
import { Link } from "react-router";
import { Glyph } from "@/components/primitives/glyph/glyph.component";
import { Container } from "../container/container.component";
import * as styles from "./error-screen.css";

export interface ErrorScreenLink {
  label: string;
  to: string;
  isLit?: boolean;
}

export interface ErrorScreenProps {
  code: string;
  title: string;
  command: string;
  output: string;
  children: React.ReactNode;
  links: ErrorScreenLink[];
  stack?: string;
  aside?: React.ReactNode;
}

export function ErrorScreen({
  code,
  title,
  command,
  output,
  children,
  links,
  stack,
  aside,
}: ErrorScreenProps) {
  return (
    <main className={styles.pageStyle}>
      <Container className={clsx(styles.layoutStyle, aside && styles.splitStyle)}>
        <div className={styles.contentStyle}>
          <div className={styles.shellStyle} aria-hidden="true">
            <p className={styles.terminalStyle}>
              <span className={styles.promptStyle}>_❯</span>
              <span className={styles.commandStyle}>{command}</span>
              <span className={styles.cursorStyle}>▐</span>
            </p>
            <p className={styles.outputStyle}>{output}</p>
          </div>

          <p className={styles.codeStyle}>{code}</p>
          <h1 className={styles.titleStyle}>{title}</h1>
          <div className={styles.detailsStyle}>{children}</div>

          <nav aria-label="Ways back" className={styles.linksStyle}>
            {links.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className={styles.linkStyle({ primary: index === 0 })}
              >
                {link.isLit && <span className={styles.litStyle} aria-hidden="true" />}
                {index === 0 && <Glyph>_</Glyph>}
                {link.label}
                {index === 0 ? <Glyph>_</Glyph> : <Glyph> →</Glyph>}
              </Link>
            ))}
          </nav>

          {stack && (
            <pre className={styles.stackStyle}>
              <code>{stack}</code>
            </pre>
          )}
        </div>
        {aside}
      </Container>
    </main>
  );
}
