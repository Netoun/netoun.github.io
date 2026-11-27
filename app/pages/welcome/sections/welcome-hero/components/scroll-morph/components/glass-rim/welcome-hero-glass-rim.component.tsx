import { useEffect, useRef, useState } from "react";
import type { Uniforms } from "@/components/misc/canvas-renderer/canvas-renderer.types";
import { useShaderCanvas } from "@/components/misc/canvas-renderer/use-canvas-shader.hook";
import {
  FRAGMENT_SHADER,
  VERTEX_SHADER,
} from "@/components/misc/shaders/glass-rim/glass-rim.shader";
import { useAnimationPriority } from "@/hooks/use-animation-priority.hook";
import { HERO_COMPOSITION_WINDOW } from "../../../../welcome-hero-mesh-data";
import * as styles from "./welcome-hero-glass-rim.css";

const glassRimShader = { vertexGLSL: VERTEX_SHADER, fragmentGLSL: FRAGMENT_SHADER } as const;

const VIEW: [number, number, number, number] = [
  ...HERO_COMPOSITION_WINDOW.scale,
  ...HERO_COMPOSITION_WINDOW.offset,
];

interface WelcomeHeroGlassRimProps {
  meshReady: boolean;
}

export function WelcomeHeroGlassRim({ meshReady }: WelcomeHeroGlassRimProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [geometry, setGeometry] = useState<Uniforms | null>(null);
  const armed = useAnimationPriority({ priority: "low", isVisible: meshReady });

  useEffect(() => {
    const frame = stageRef.current?.parentElement;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize?.[0];
      const width = box ? box.inlineSize : entry.contentRect.width;
      const height = box ? box.blockSize : entry.contentRect.height;
      const rim = Number.parseFloat(getComputedStyle(frame, "::before").borderTopWidth);
      const radius = Number.parseFloat(getComputedStyle(frame).borderTopLeftRadius);
      setGeometry({ u_frame: [width, height], u_rim: [rim, radius], u_view: VIEW });
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const { type } = useShaderCanvas(canvasRef, glassRimShader, {
    disabled: !armed || !geometry,
    uniforms: geometry ?? undefined,
    powerPreference: "low-power",
    renderScale: { min: 1, max: 2 },
    respectVisibility: true,
  });

  if (type === "svg") return null;

  return (
    <div ref={stageRef} className={styles.glassRimStage}>
      <canvas ref={canvasRef} className={styles.glassRimCanvas} data-glass-rim aria-hidden="true" />
    </div>
  );
}
