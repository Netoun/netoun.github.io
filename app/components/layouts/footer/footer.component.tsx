import clsx from "clsx";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Container } from "@/components/layouts/container/container.component";
import { ServerUnitRack } from "@/components/misc/server-unit/server-unit.component";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer.hook";
import { FooterBackground } from "./components/background/footer-background.component";
import { FooterPatchCable } from "./components/patch-cable/footer-patch-cable.component";
import { FooterPatchPlate } from "./components/patch-plate/footer-patch-plate.component";
import {
  FooterStatusStrip,
  type FooterStatus,
} from "./components/status-strip/footer-status-strip.component";
import { restPortId, toFooterPorts, type FooterFile, type FooterPortLink } from "./footer-patch";
import * as styles from "./footer.css";
import { Glyph } from "@/components/primitives/glyph/glyph.component";
import { TailArrowIcon } from "@/components/primitives/icons/tail-arrow-icon.component";

export type FooterLink = FooterPortLink;
export type { FooterFile };
export type { FooterStatus };

export interface FooterProps {
  className?: string;
  id?: string;
  links: readonly FooterLink[];
  labs: { href: string; count: number };
  rackLabHref: string;
  status: FooterStatus;
  file?: FooterFile;
}

export function Footer({ className, id, links, labs, rackLabHref, status, file }: FooterProps) {
  const ports = useMemo(() => toFooterPorts(links), [links]);
  const resting = restPortId(ports);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const plugged = hovered ?? focused ?? resting;
  const pluggedIndex = ports.findIndex((port) => port.id === plugged);
  const pluggedPort = pluggedIndex === -1 ? null : ports[pluggedIndex];
  const rackLabPath = rackLabHref.replace(/\/$/, "");

  const { ref: panelRef, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.35,
  });
  const [hasArrived, setHasArrived] = useState(false);
  if (isIntersecting && !hasArrived) setHasArrived(true);

  return (
    <footer id={id} className={clsx(styles.footerStyle, className)}>
      <div ref={panelRef} className={styles.footerVisualContainerStyle}>
        <FooterBackground />
        <Container>
          <div className={styles.footerContentStyle}>
            <div className={styles.rackColumnStyle}>
              <div className={styles.rackWrapperStyle} aria-hidden="true">
                <ServerUnitRack
                  size="inherit"
                  patch={{
                    ports: ports.map((port) => ({ id: port.id, accent: port.accent })),
                    plugged,
                  }}
                />
              </div>
              <Link
                to={rackLabHref}
                className={styles.rackCaptionStyle}
                aria-label={`${rackLabPath} — the server rack, live with its source`}
              >
                <Glyph className={styles.rackCaptionArrowStyle}>
                  <TailArrowIcon />
                </Glyph>
                {rackLabPath}
              </Link>
            </div>

            <div className={styles.contactColumnStyle}>
              <h2 className={styles.headingStyle}>
                <Glyph className={styles.promptStyle}>_❯</Glyph>
                Establish link
                <Glyph className={styles.cursorStyle}>▐</Glyph>
              </h2>
              <FooterPatchPlate
                ports={ports}
                plugged={plugged}
                onHover={setHovered}
                onFocusPort={setFocused}
                labs={labs}
                file={file}
              />
            </div>

            <div className={styles.statusRowStyle}>
              <FooterStatusStrip status={status} busy={hovered !== null || focused !== null} />
            </div>
          </div>
        </Container>

        {hasArrived && pluggedPort && (
          <FooterPatchCable
            containerRef={panelRef}
            portId={pluggedPort.id}
            portIndex={pluggedIndex}
            accent={pluggedPort.accent}
          />
        )}
      </div>
    </footer>
  );
}
