import { useEffect, useReducer, useRef } from "react";

export function useZoneReveal(shouldAnimate: boolean): number {
  const [visibleZones, dispatch] = useReducer((_state: number, action: number) => action, 0);
  const hasRevealedRef = useRef(false);

  useEffect(() => {
    if (!shouldAnimate) return;

    if (hasRevealedRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasRevealedRef.current = true;
      dispatch(4);
      return;
    }

    let zone = 1;
    const interval = setInterval(() => {
      dispatch(zone);
      zone += 1;
      if (zone > 4) {
        hasRevealedRef.current = true;
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [shouldAnimate]);

  return visibleZones;
}
