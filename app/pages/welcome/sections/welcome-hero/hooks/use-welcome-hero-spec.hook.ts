import { createContext, startTransition, useContext, useEffect, useState } from "react";
import { welcomeButtonGlow } from "../welcome-hero.css";

export interface WelcomeHeroSpecValues {
  heading: readonly string[];
  lead: readonly string[];
  cta: readonly string[];
  gutter: number;
  laptopFaces: number;
}

export const WelcomeHeroSpecContext = createContext<WelcomeHeroSpecValues | null>(null);

export function useWelcomeHeroSpec(): WelcomeHeroSpecValues | null {
  return useContext(WelcomeHeroSpecContext);
}

type SpecStyle = Pick<
  CSSStyleDeclaration,
  | "borderTopLeftRadius"
  | "fontFamily"
  | "fontSize"
  | "fontStyle"
  | "fontWeight"
  | "letterSpacing"
  | "lineHeight"
  | "maxWidth"
  | "textTransform"
>;

const px = (value: string) => Number.parseFloat(value);

const trim = (value: number) => String(Number(value.toFixed(3)));

const signed = (value: number) => (value < 0 ? `−${trim(-value)}` : trim(value));

const firstFamily = (family: string) =>
  (family.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "");

export function formatHeadingSpec(style: SpecStyle, breakAfter?: string): string[] {
  const size = px(style.fontSize);
  const italic = style.fontStyle === "italic" ? " Italic" : "";
  const maxWidth = px(style.maxWidth);
  const breakNote = breakAfter ? ` · breaks after ${breakAfter}` : "";
  return [
    "H1 · DISPLAY",
    `${firstFamily(style.fontFamily)}${italic} ${style.fontWeight}`,
    `${trim(size)} / ${trim(px(style.lineHeight) / size)} · ${signed(px(style.letterSpacing) / size)}em`,
    ...(Number.isFinite(maxWidth) ? [`max ${trim(maxWidth / size)}em${breakNote}`] : []),
  ];
}

export function lastBreakWord(element: Element): string | undefined {
  const breaks = element.querySelectorAll("br");
  const before = breaks[breaks.length - 1]?.previousSibling?.textContent ?? "";
  return before.trim().split(/\s+/).at(-1) || undefined;
}

export function formatLeadSpec(style: SpecStyle, rootFontSize: number): string[] {
  const size = px(style.fontSize);
  const maxWidth = px(style.maxWidth);
  const measure = Number.isFinite(maxWidth) ? `${trim(maxWidth / rootFontSize)}rem · ` : "";
  return [`${measure}${trim(size)} / ${trim(px(style.lineHeight) / size)}`];
}

export function formatCtaSpec(style: SpecStyle): string[] {
  return [
    "CTA · MACHINE VOICE",
    `${firstFamily(style.fontFamily)} ${style.fontWeight} · ${trim(px(style.fontSize))} · ${style.textTransform}`,
    `radius ${trim(px(style.borderTopLeftRadius))} · ${welcomeButtonGlow}`,
  ];
}

const formatDegrees = (value: number) => `${signed(Number(value.toFixed(1)))}°`;

export function formatLaptopTilt(rotateY: number, rotateX: number): string {
  return `rotateY ${formatDegrees(rotateY)} · rotateX ${formatDegrees(rotateX)}`;
}

const LAPTOP_FACES_SELECTOR = '[id^="computer-frame-lid-"], [id^="computer-frame-chassis-"]';

function readHeroSpec(section: HTMLElement, container: HTMLElement): WelcomeHeroSpecValues | null {
  const heading = section.querySelector<HTMLElement>('[data-spec-target="heading"]');
  const lead = section.querySelector<HTMLElement>('[data-spec-target="lead"]');
  const cta = section.querySelector<HTMLElement>('[data-spec-target="cta"] > :first-child');
  if (!heading || !lead || !cta) return null;

  const rootFontSize = px(getComputedStyle(document.documentElement).fontSize) || 16;
  return {
    heading: formatHeadingSpec(getComputedStyle(heading), lastBreakWord(heading)),
    lead: formatLeadSpec(getComputedStyle(lead), rootFontSize),
    cta: formatCtaSpec(getComputedStyle(cta)),
    gutter: Math.round(
      heading.getBoundingClientRect().left - container.getBoundingClientRect().left,
    ),
    laptopFaces: section.querySelectorAll(LAPTOP_FACES_SELECTOR).length,
  };
}

const sameSpec = (a: WelcomeHeroSpecValues, b: WelcomeHeroSpecValues) =>
  JSON.stringify(a) === JSON.stringify(b);

const RESIZE_DEBOUNCE_MS = 150;

interface UseWelcomeHeroSpecProviderOptions {
  sectionRef: React.RefObject<HTMLElement | null>;
  containerRef: React.RefObject<HTMLElement | null>;
}

export function useWelcomeHeroSpecProvider({
  sectionRef,
  containerRef,
}: UseWelcomeHeroSpecProviderOptions): WelcomeHeroSpecValues | null {
  const [values, setValues] = useState<WelcomeHeroSpecValues | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    let cancelled = false;
    let timer: number | undefined;
    let observer: ResizeObserver | undefined;

    const measure = () => {
      const next = readHeroSpec(section, container);
      if (!next) return;
      startTransition(() => {
        setValues((previous) => (previous && sameSpec(previous, next) ? previous : next));
      });
    };

    void document.fonts.ready.then(() => {
      if (cancelled) return;
      let isFirstCallback = true;
      observer = new ResizeObserver(() => {
        window.clearTimeout(timer);
        if (isFirstCallback) {
          isFirstCallback = false;
          measure();
          return;
        }
        timer = window.setTimeout(measure, RESIZE_DEBOUNCE_MS);
      });
      observer.observe(container);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.clearTimeout(timer);
    };
  }, [sectionRef, containerRef]);

  return values;
}
