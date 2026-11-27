import { memo, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useShaderCanvas } from "@/components/misc/canvas-renderer/use-canvas-shader.hook";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "@/components/misc/shaders/crt/crt.shader";
import * as styles from "./crt-canvas.css";

const crtShader = {
  vertexGLSL: VERTEX_SHADER,
  fragmentGLSL: FRAGMENT_SHADER,
} as const;

export interface CrtCanvasProps {
  className?: string;
}

function CrtCanvasComponent({ className }: CrtCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || armed || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setArmed(true);
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [armed]);

  const { type } = useShaderCanvas(canvasRef, crtShader, {
    animate: true,
    disabled: !armed,
    powerPreference: "low-power",
    renderScale: { min: 1, max: 1 },
  });

  if (type === "svg") return null;

  return (
    <canvas ref={canvasRef} className={clsx(styles.crtCanvas, className)} aria-hidden="true" />
  );
}

export const CrtCanvas = memo(CrtCanvasComponent);
