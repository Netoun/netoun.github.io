import { setElementVars } from "@vanilla-extract/dynamic";
import { useEffect, type RefObject } from "react";
import { magnetOffset } from "./use-magnetic.css";

const ATTRACTION_RADIUS = 80;
const MAX_OFFSET = 4;

export function computeMagnetOffset(
  dx: number,
  dy: number,
  radius: number = ATTRACTION_RADIUS,
): { x: number; y: number } {
  const distance = Math.hypot(dx, dy);
  if (distance === 0 || distance > radius) {
    return { x: 0, y: 0 };
  }
  const strength = 1 - distance / radius;
  return {
    x: (dx / distance) * MAX_OFFSET * strength,
    y: (dy / distance) * MAX_OFFSET * strength,
  };
}

export function useMagnetic<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let cachedRect: DOMRect | null = null;
    let cachedAt = 0;
    let lastX = "";
    let lastY = "";
    const invalidateRect = () => {
      cachedRect = null;
    };

    const onMouseMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame((now) => {
        frame = 0;
        if (!cachedRect || now - cachedAt > 1000) {
          cachedRect = element.getBoundingClientRect();
          cachedAt = now;
        }
        const rect = cachedRect;
        const { x, y } = computeMagnetOffset(
          pointerX - (rect.left + rect.width / 2),
          pointerY - (rect.top + rect.height / 2),
        );
        const nextX = `${x}px`;
        const nextY = `${y}px`;
        if (nextX === lastX && nextY === lastY) return;
        lastX = nextX;
        lastY = nextY;
        setElementVars(element, { [magnetOffset.x]: nextX, [magnetOffset.y]: nextY });
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", invalidateRect, { passive: true });
    window.addEventListener("resize", invalidateRect, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", invalidateRect);
      window.removeEventListener("resize", invalidateRect);
      if (frame) cancelAnimationFrame(frame);
      setElementVars(element, { [magnetOffset.x]: "0px", [magnetOffset.y]: "0px" });
    };
  }, [ref]);
}
