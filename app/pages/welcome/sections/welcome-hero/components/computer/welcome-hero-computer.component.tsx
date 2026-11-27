import { setElementVars } from "@vanilla-extract/dynamic";
import clsx from "clsx";
import { memo, type RefObject, useCallback, useEffect, useRef } from "react";
import { Computer } from "@/components/misc/computer/computer.component";
import { useAnimationPriority } from "@/hooks/use-animation-priority.hook";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer.hook";
import type { MousePosition } from "@/hooks/use-mouse-position.hook";
import { CyberneticGlyphGrid } from "@/components/misc/cybernetic-glyph-grid/cybernetic-glyph-grid.component";
import { FakeConsole } from "@/components/misc/fake-console/fake-console.component";
import { GlitchSignalMap } from "@/components/misc/glitch-signal-map/glitch-signal-map.component";
import { SystemMetricsPanel } from "@/components/misc/system-metrics-panel/system-metrics-panel.component";
import { useCanTilt } from "../../hooks/use-can-tilt.hook";
import { formatLaptopTilt, useWelcomeHeroSpec } from "../../hooks/use-welcome-hero-spec.hook";
import { useZoneReveal } from "../../hooks/use-zone-reveal.hook";
import { useHeroAnimation, useHeroAnimationValue } from "../../orchestrator/hero-animation.context";
import { heroSpecGroup, heroSpecShown } from "../../welcome-hero-spec.css";
import { WelcomeHeroSpecNote } from "../spec-note/welcome-hero-spec-note.component";
import { WelcomeHeroComputerSplash } from "./components/splash/welcome-hero-computer-splash.component";
import * as styles from "./welcome-hero-computer.css";

const { x: BASE_ROTATION_X, y: BASE_ROTATION_Y } = styles.heroComputerBaseTilt;
const TILT_AMPLITUDE = 2.8;
const TILT_DAMPING = 0.1;

const tiltLabel = ({ x, y }: { x: number; y: number }) =>
  formatLaptopTilt(x * styles.heroComputerTiltScale, y * styles.heroComputerTiltScale);

const TILT_LINE_INDEX = 1;
const BASE_TILT_LABEL = tiltLabel({ x: BASE_ROTATION_X, y: BASE_ROTATION_Y });

function writeTilt(element: HTMLElement | null, rotation: { x: number; y: number }) {
  if (!element) return;
  setElementVars(element, {
    [styles.heroComputerTiltX]: `${rotation.x}deg`,
    [styles.heroComputerTiltY]: `${rotation.y}deg`,
  });
}

function writeTiltLine(line: HTMLSpanElement | null, rotation: { x: number; y: number }) {
  if (!line) return;
  const text = tiltLabel(rotation);
  if (line.textContent !== text) line.textContent = text;
}

interface WelcomeHeroComputerComponentProps {
  mousePositionRef: RefObject<MousePosition>;
}

const HERO_COMPUTER_ZONES = [
  {
    id: "hero-computer-zone1",
    className: styles.zone1Styles,
    render: (isAnimating: boolean) => <FakeConsole isAnimating={isAnimating} />,
  },
  {
    id: "hero-computer-zone2",
    className: styles.zone2Styles,
    render: (isAnimating: boolean) => <GlitchSignalMap isAnimating={isAnimating} />,
  },
  {
    id: "hero-computer-zone3",
    className: styles.zone3Styles,
    render: (isAnimating: boolean) => <CyberneticGlyphGrid isAnimating={isAnimating} />,
  },
  {
    id: "hero-computer-zone4",
    className: styles.zone4Styles,
    render: (isAnimating: boolean) => <SystemMetricsPanel isAnimating={isAnimating} />,
  },
] as const;

function WelcomeHeroComputerComponentInner({
  mousePositionRef,
}: WelcomeHeroComputerComponentProps) {
  const heroAnimationEnabled = useHeroAnimationValue(useHeroAnimation(), "shouldAnimate");
  const capturesRef = useRef<HTMLDivElement>(null);
  const tiltLineRef = useRef<HTMLSpanElement | null>(null);
  const spec = useWelcomeHeroSpec();
  const attachTiltLine = useCallback((element: HTMLSpanElement | null) => {
    tiltLineRef.current = element;
    writeTiltLine(element, lastRotationRef.current);
  }, []);

  const lastRotationRef = useRef({ x: BASE_ROTATION_X, y: BASE_ROTATION_Y });

  const { ref: intersectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "100px",
  });

  const shouldAnimate =
    useAnimationPriority({
      priority: "medium",
      isVisible: isIntersecting,
    }) && heroAnimationEnabled;

  const visibleZones = useZoneReveal(shouldAnimate);
  const canTilt = useCanTilt();

  useEffect(() => {
    const resetToBasePose = () => {
      lastRotationRef.current = { x: BASE_ROTATION_X, y: BASE_ROTATION_Y };
      writeTiltLine(tiltLineRef.current, lastRotationRef.current);
      writeTilt(capturesRef.current, lastRotationRef.current);
    };

    if (!canTilt) {
      resetToBasePose();
      return;
    }

    if (!shouldAnimate) return;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const currentMousePos = mousePositionRef.current;
      if (currentMousePos.x === 0 && currentMousePos.y === 0) return;

      const nx = Math.min(1, Math.max(-1, (currentMousePos.x / window.innerWidth) * 2 - 1));
      const ny = Math.min(1, Math.max(-1, (currentMousePos.y / window.innerHeight) * 2 - 1));

      const target = {
        x: BASE_ROTATION_X - nx * TILT_AMPLITUDE,
        y: BASE_ROTATION_Y - ny * TILT_AMPLITUDE,
      };

      const current = lastRotationRef.current;
      const next = {
        x: current.x + (target.x - current.x) * TILT_DAMPING,
        y: current.y + (target.y - current.y) * TILT_DAMPING,
      };

      if (Math.abs(next.x - current.x) < 0.002 && Math.abs(next.y - current.y) < 0.002) {
        return;
      }

      lastRotationRef.current = next;
      writeTiltLine(tiltLineRef.current, next);
      writeTilt(capturesRef.current, next);
    };

    let frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, canTilt, mousePositionRef]);

  return (
    <div
      ref={(element) => {
        intersectionRef.current = element;
      }}
      className={styles.welcomeHeroComputerWrapperStyles}
      data-spec-target="laptop"
      data-anim-disabled={isIntersecting ? "false" : "true"}
    >
      <div
        aria-hidden="true"
        ref={capturesRef}
        className={styles.welcomeHeroComputerCapturesStyles}
      >
        <Computer>
          <div className={styles.welcomeHeroComputerStyles}>
            <span
              className={clsx(
                styles.welcomeHeroComputerSelectionStyles,
                heroSpecGroup.laptop,
                heroSpecShown.block,
              )}
            />
            {visibleZones === 0 ? (
              <WelcomeHeroComputerSplash />
            ) : (
              HERO_COMPUTER_ZONES.map(({ id, className, render }, index) => (
                <div key={id} id={id} className={className} data-revealed={index < visibleZones}>
                  {render(index < visibleZones && shouldAnimate)}
                </div>
              ))
            )}
          </div>
        </Computer>
      </div>
      <WelcomeHeroSpecNote
        group="laptop"
        lines={
          spec
            ? ["COMPUTER · CSS 3D", BASE_TILT_LABEL, `${spec.laptopFaces} faces · preserve-3d`]
            : undefined
        }
        className={styles.welcomeHeroComputerNoteStyles}
        accent="mint"
        liveLine={{ index: TILT_LINE_INDEX, ref: attachTiltLine }}
      />
    </div>
  );
}
export const WelcomeHeroComputerComponent = memo(WelcomeHeroComputerComponentInner);
