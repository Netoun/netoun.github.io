import { setElementVars } from "@vanilla-extract/dynamic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { revealIndex } from "@/styles/animations.css";

export type RevealState = "idle" | "revealed" | "static";

const STAGGER_INDEX_CAP = 5;

const RATIO_STEPS = Array.from({ length: 21 }, (_, step) => step / 20);

function coversThreshold(entry: IntersectionObserverEntry, threshold: number): boolean {
  if (!entry.isIntersecting) return false;
  const viewport = entry.rootBounds?.height ?? window.innerHeight;
  const reference = Math.min(entry.boundingClientRect.height, viewport);
  return entry.intersectionRect.height >= reference * threshold;
}

interface UseRevealOptions {
  rootMargin?: string;
  threshold?: number;
}

export function useReveal<T extends HTMLElement = HTMLElement>(options: UseRevealOptions = {}) {
  const { rootMargin = "0px", threshold = 0.15 } = options;
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState | null>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      const items = element.querySelectorAll<HTMLElement>("[data-reveal-item]");
      items.forEach((item, index) => {
        setElementVars(item, { [revealIndex]: String(Math.min(index, STAGGER_INDEX_CAP)) });
      });
    }

    const isLinkTarget = element.id !== "" && window.location.hash === `#${element.id}`;
    // oxlint-disable-next-line react/set-state-in-effect
    setState(reducedMotion || isLinkTarget ? "static" : "idle");
  }, []);

  useEffect(() => {
    if (state !== "idle") return;
    const element = ref.current;
    if (!element) return;

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setState("static");
    };
    window.addEventListener("pageshow", onPageShow);

    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (element.id !== "" && link?.getAttribute("href") === `#${element.id}`) {
        setState("static");
      }
    };
    document.addEventListener("click", onClick, { capture: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (coversThreshold(entry, threshold)) {
          setState("revealed");
          observer.disconnect();
        }
      },
      { rootMargin, threshold: [...new Set([...RATIO_STEPS, threshold])] },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [state, rootMargin, threshold]);

  return { ref, state };
}
