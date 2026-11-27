import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
  RendererOptions,
  RendererSession,
  RendererType,
  ShaderBundle,
} from "./canvas-renderer.types";
import { createCanvasRenderer } from "./create-canvas-renderer";

export interface UseShaderCanvasOptions extends RendererOptions {
  disabled?: boolean;
}

export function useShaderCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  shader: ShaderBundle,
  options: UseShaderCanvasOptions = {},
): { type: RendererType } {
  const [type, setType] = useState<RendererType>("pending");
  const sessionRef = useRef<RendererSession | null>(null);

  const optionsRef = useRef(options);
  useLayoutEffect(() => {
    optionsRef.current = options;
  });

  const { disabled, uniforms } = options;
  const { vertexGLSL, fragmentGLSL, webgpuWGSL } = shader;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || disabled) return;

    const {
      disabled: _disabled,
      onReady: _onReady,
      uniforms: initialUniforms,
      ...rendererOptions
    } = optionsRef.current;
    let cancelled = false;

    createCanvasRenderer(
      canvas,
      { vertexGLSL, fragmentGLSL, webgpuWGSL },
      {
        ...rendererOptions,
        uniforms: initialUniforms,
        onReady(rendererType) {
          if (cancelled) return;
          setType(rendererType);
          optionsRef.current.onReady?.(rendererType);
        },
      },
    ).then((session) => {
      if (cancelled) {
        session.destroy();
        return;
      }
      sessionRef.current = session;
      const latestUniforms = optionsRef.current.uniforms;
      if (latestUniforms && latestUniforms !== initialUniforms) {
        session.updateUniforms(latestUniforms);
      }
    });

    return () => {
      cancelled = true;
      sessionRef.current?.destroy();
      sessionRef.current = null;
    };
  }, [canvasRef, vertexGLSL, fragmentGLSL, webgpuWGSL, disabled]);

  useEffect(() => {
    if (uniforms) sessionRef.current?.updateUniforms(uniforms);
  }, [uniforms]);

  return { type };
}
