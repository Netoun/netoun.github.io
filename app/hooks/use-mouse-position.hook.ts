import { type RefObject, useEffect, useRef } from "react";

export type MousePosition = {
  x: number;
  y: number;
};

export function useMousePosition(target?: RefObject<HTMLElement | null>): RefObject<MousePosition> {
  const mousePositionRef = useRef<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const container: HTMLElement | Window = target?.current ?? window;

    const handleMouseMove = (event: Event) => {
      if (!(event instanceof MouseEvent)) return;
      mousePositionRef.current.x = event.clientX;
      mousePositionRef.current.y = event.clientY;
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
    };
  }, [target]);

  return mousePositionRef;
}
