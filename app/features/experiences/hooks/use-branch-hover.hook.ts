import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";

const SCROLL_SETTLE_MS = 200;

export function useBranchHover(onLitBranchChange: (slug: string | null) => void) {
  const lastScrollRef = useRef(Number.NEGATIVE_INFINITY);

  useEffect(() => {
    const onScroll = () => {
      lastScrollRef.current = performance.now();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (slug: string) => ({
    onPointerMove: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (performance.now() - lastScrollRef.current < SCROLL_SETTLE_MS) return;
      onLitBranchChange(slug);
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType === "mouse") onLitBranchChange(null);
    },
  });
}
