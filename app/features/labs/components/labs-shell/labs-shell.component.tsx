import type { ReactNode } from "react";
import { useParams } from "react-router";
import { Container } from "@/components/layouts/container/container.component";
import { labs } from "../../data/experiments";
import { LabsDock } from "../labs-dock/labs-dock.component";
import { LabsPathLine } from "../labs-path-line/labs-path-line.component";
import * as styles from "./labs-shell.css";

interface LabsShellProps {
  children: ReactNode;
  footer: ReactNode;
  footerId: string;
}

export function LabsShell({ children, footer, footerId }: LabsShellProps) {
  const { slug } = useParams();
  const current = labs.getBySlug(slug);

  return (
    <div className={styles.shellStyle}>
      <LabsDock
        experiments={labs.getAll()}
        currentSlug={current?.slug}
        hideWhenVisibleId={footerId}
      />
      <main className={styles.mainStyle}>
        <Container>
          <LabsPathLine slug={current?.slug} />
          {children}
        </Container>
      </main>
      {footer}
    </div>
  );
}
