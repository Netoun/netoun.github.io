import { setElementVars } from "@vanilla-extract/dynamic";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "react-aria-components";
import type { PressEvent } from "react-aria-components";
import { Link } from "react-router";
import { useWelcomeSectionsDisclosure } from "../../hooks/use-welcome-sections-disclosure.hook";
import { readSections } from "./welcome-sections-nav-readout";
import * as styles from "./welcome-sections-nav.css";
import { LinkArrow } from "@/components/primitives/link-arrow/link-arrow.component";

const SECTIONS = [
  { id: "intro", index: "_00", name: "Intro" },
  { id: "projects", index: "_01", name: "Projects" },
  { id: "experience", index: "_02", name: "Experience" },
  { id: "skills", index: "_03", name: "Skills" },
  { id: "contact", index: "_04", name: "Contact" },
] as const;

const LAST_INDEX = SECTIONS.length - 1;

const TRACK_PATH = "M0 6 C 20 10.5, 40 1.5, 60 6 C 80 10.5, 100 1.5, 120 6";

export function WelcomeSectionsNav() {
  const navRef = useRef<HTMLElement>(null);
  const trackLitRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const { isOpen, setIsOpen } = useWelcomeSectionsDisclosure(navRef);
  const listId = useId();
  const gradientId = useId();

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const tops = SECTIONS.map((section, index) => {
        if (index === 0) return 0;
        const element = document.getElementById(section.id);
        return element ? element.getBoundingClientRect().top + window.scrollY : 0;
      });
      const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
      const readout = readSections(tops, window.scrollY, window.innerHeight, scrollMax);

      if (trackLitRef.current) {
        setElementVars(trackLitRef.current, {
          [styles.sectionsNavLit]: readout.progress.toFixed(4),
        });
      }

      setActiveIndex(readout.activeIndex);
      setPastHero(window.scrollY > (tops[1] > 0 ? tops[1] * 0.5 : window.innerHeight));
    };

    const requestUpdate = () => {
      if (rafId === 0) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, []);

  const onTogglePress = (event: PressEvent) => {
    if (event.pointerType === "mouse" && isOpen) return;
    setIsOpen((open) => !open);
  };

  const active = SECTIONS[activeIndex];
  const isVisible = pastHero && (activeIndex < LAST_INDEX || isOpen);

  return (
    <>
      <div className={styles.scrimStyle} data-open={isOpen || undefined} aria-hidden="true" />
      <nav
        ref={navRef}
        aria-label="Sections"
        className={styles.navStyle}
        data-visible={isVisible || undefined}
        data-open={isOpen || undefined}
      >
        <Button
          className={styles.toggleStyle}
          aria-expanded={isOpen}
          aria-controls={listId}
          onPress={onTogglePress}
        >
          <span className={styles.toggleLabelStyle}>
            <span className={styles.srOnlyStyle}>Sections, current: </span>
            <span className={styles.indexStyle} aria-hidden="true">
              {active.index}{" "}
            </span>
            <span key={active.id} className={styles.currentNameStyle}>
              {active.name}
            </span>
          </span>
          <svg className={styles.chevronStyle} viewBox="0 0 14 14" aria-hidden="true">
            <path d="M3 9 L7 5 L11 9" />
          </svg>
        </Button>

        <div id={listId} className={styles.listRegionStyle} inert={!isOpen}>
          <ul className={styles.listStyle}>
            {SECTIONS.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={styles.linkStyle}
                  onClick={() => setIsOpen(false)}
                >
                  <span aria-hidden="true">{section.index} / </span>
                  <span className={styles.linkNameStyle}>{section.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <span className={styles.dividerStyle} aria-hidden="true" />
        <Link to="/labs/" className={styles.labsStyle}>
          Labs <LinkArrow direction="east" />
        </Link>

        <span className={styles.trackStyle} aria-hidden="true">
          <svg className={styles.trackSvgStyle} viewBox="0 0 120 12" preserveAspectRatio="none">
            <path
              d={TRACK_PATH}
              vectorEffect="non-scaling-stroke"
              className={styles.trackBaseStyle}
            />
          </svg>
          <span ref={trackLitRef} className={styles.trackLitStyle}>
            <svg className={styles.trackSvgStyle} viewBox="0 0 120 12" preserveAspectRatio="none">
              <defs>
                <linearGradient
                  id={gradientId}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="6"
                  x2="120"
                  y2="6"
                >
                  <stop offset="0" className={styles.gradientStopStartStyle} />
                  <stop offset="0.5" className={styles.gradientStopMidStyle} />
                  <stop offset="1" className={styles.gradientStopEndStyle} />
                </linearGradient>
              </defs>
              <path
                d={TRACK_PATH}
                vectorEffect="non-scaling-stroke"
                stroke={`url(#${gradientId})`}
                className={styles.trackHaloStyle}
              />
              <path
                d={TRACK_PATH}
                vectorEffect="non-scaling-stroke"
                stroke={`url(#${gradientId})`}
                className={styles.trackNeonStyle}
              />
            </svg>
          </span>
          {SECTIONS.map((section, index) => (
            <span
              key={section.id}
              className={styles.stationStyle}
              data-lit={index <= activeIndex || undefined}
            />
          ))}
        </span>
      </nav>
    </>
  );
}
