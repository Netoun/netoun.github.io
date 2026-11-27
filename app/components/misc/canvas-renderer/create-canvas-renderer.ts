import type {
  RendererOptions,
  RendererSession,
  RendererType,
  ShaderBundle,
  Uniforms,
} from "./canvas-renderer.types";

type WebGPUContext = {
  device: GPUDevice;
  context: GPUCanvasContext;
  pipeline: GPURenderPipeline;
  bindGroup: GPUBindGroup;
  uniformBuffer: GPUBuffer;
  format: GPUTextureFormat;
};

type WebGLData = {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  uniforms: Map<string, WebGLUniformLocation | null>;
  positionBuffer: WebGLBuffer;
};

function getDevicePixelRatio(options: RendererOptions): number {
  const dpr = window.devicePixelRatio || 1;
  const min = options.renderScale?.min ?? 1;
  const max = options.renderScale?.max ?? dpr;
  return Math.min(Math.max(dpr, min), max);
}

function resizeCanvas(
  canvas: HTMLCanvasElement,
  cssSize: { width: number; height: number },
  dpr: number,
): { width: number; height: number } {
  const width = Math.max(1, Math.floor(cssSize.width * dpr));
  const height = Math.max(1, Math.floor(cssSize.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  return { width, height };
}

function compileGLShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    if (import.meta.env.DEV) console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function setupWebGL(
  canvas: HTMLCanvasElement,
  shader: ShaderBundle,
  options: RendererOptions,
): WebGLData | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: options.powerPreference ?? "high-performance",
  });
  if (!gl) return null;

  const vertexShader = compileGLShader(gl, gl.VERTEX_SHADER, shader.vertexGLSL);
  const fragmentShader = compileGLShader(gl, gl.FRAGMENT_SHADER, shader.fragmentGLSL);
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) console.warn(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  gl.useProgram(program);

  const positionBuffer = gl.createBuffer();
  if (!positionBuffer) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const positionLocation = gl.getAttribLocation(program, "a_position");
  if (positionLocation === -1) {
    gl.deleteBuffer(positionBuffer);
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    program,
    uniforms: new Map(),
    positionBuffer,
  };
}

function applyWebGLUniforms(gl: WebGLRenderingContext, data: WebGLData, uniforms: Uniforms) {
  for (const [name, value] of Object.entries(uniforms)) {
    let uniformLocation = data.uniforms.get(name);
    if (uniformLocation === undefined) {
      uniformLocation = gl.getUniformLocation(data.program, name);
      data.uniforms.set(name, uniformLocation);
    }
    if (!uniformLocation) continue;
    if (typeof value === "number") {
      gl.uniform1f(uniformLocation, value);
    } else if (value.length === 2) {
      gl.uniform2f(uniformLocation, value[0], value[1]);
    } else if (value.length === 3) {
      gl.uniform3f(uniformLocation, value[0], value[1], value[2]);
    } else if (value.length === 4) {
      gl.uniform4f(uniformLocation, value[0], value[1], value[2], value[3]);
    }
  }
}

async function setupWebGPU(
  canvas: HTMLCanvasElement,
  shader: ShaderBundle,
  options: RendererOptions,
  shouldAbort: () => boolean,
): Promise<WebGPUContext | null> {
  const gpu = navigator.gpu;
  if (!gpu || !shader.webgpuWGSL || shouldAbort()) return null;

  const adapter = await gpu.requestAdapter({
    powerPreference: options.powerPreference ?? "high-performance",
  });
  if (!adapter || shouldAbort()) return null;

  const device = await adapter.requestDevice();
  if (shouldAbort()) {
    device.destroy();
    return null;
  }

  const context = canvas.getContext("webgpu");
  if (!context || shouldAbort()) {
    device.destroy();
    return null;
  }

  try {
    const format = gpu.getPreferredCanvasFormat();
    context.configure({ device, format, alphaMode: "premultiplied" });

    const shaderModule = device.createShaderModule({ code: shader.webgpuWGSL });
    const pipeline = device.createRenderPipeline({
      layout: "auto",
      vertex: { module: shaderModule, entryPoint: "vsMain" },
      fragment: {
        module: shaderModule,
        entryPoint: "fsMain",
        targets: [{ format }],
      },
      primitive: { topology: "triangle-list" },
    });

    const uniformBuffer = device.createBuffer({
      size: 32,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });

    const bindGroup = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
    });

    return { device, context, pipeline, bindGroup, uniformBuffer, format };
  } catch (error) {
    device.destroy();
    throw error;
  }
}

function drawWebGPU(ctx: WebGPUContext, canvas: HTMLCanvasElement, uniforms: Uniforms) {
  const resolution = uniforms.u_resolution as [number, number] | undefined;
  const time = (uniforms.u_time as number) ?? 0;
  const quality = (uniforms.u_quality as number) ?? 0;
  const scroll = (uniforms.u_scroll as number) ?? 0;

  const w = canvas.width;
  const h = canvas.height;

  ctx.device.queue.writeBuffer(
    ctx.uniformBuffer,
    0,
    new Float32Array([resolution?.[0] ?? w, resolution?.[1] ?? h, time, quality, scroll]),
  );

  const encoder = ctx.device.createCommandEncoder();
  const pass = encoder.beginRenderPass({
    colorAttachments: [
      {
        view: ctx.context.getCurrentTexture().createView(),
        clearValue: { r: 0, g: 0, b: 0, a: 0 },
        loadOp: "clear",
        storeOp: "store",
      },
    ],
  });
  pass.setPipeline(ctx.pipeline);
  pass.setBindGroup(0, ctx.bindGroup);
  pass.draw(6);
  pass.end();
  ctx.device.queue.submit([encoder.finish()]);
}

export function createCanvasRenderer(
  canvas: HTMLCanvasElement,
  shader: ShaderBundle,
  options: RendererOptions = {},
): Promise<RendererSession> {
  return new Promise((resolve) => {
    const liveUniforms: Uniforms = { ...options.uniforms };
    let type: RendererType = "pending";
    let cleanupFn: (() => void) | null = null;
    let cancelled = false;
    let drawQueued = false;
    let frameId: number | null = null;
    let resizeDebounceId: number | null = null;
    let webglData: WebGLData | null = null;
    let webgpuCtx: WebGPUContext | null = null;
    let isVisible = true;
    let reducedMotion = false;
    let sizeDirty = true;
    let cssSize: { width: number; height: number } | null = null;
    let lastDpr = 0;
    let bufferWidth = 1;
    let bufferHeight = 1;

    function destroy() {
      cancelled = true;
      if (frameId !== null) cancelAnimationFrame(frameId);
      if (resizeDebounceId !== null) clearTimeout(resizeDebounceId);
      cleanupFn?.();
    }

    function resolveRenderer(r: RendererType) {
      type = r;
      options.onReady?.(r);
      const session: RendererSession = {
        get type() {
          return type;
        },
        updateUniforms(newUniforms: Uniforms) {
          Object.assign(liveUniforms, newUniforms);
          scheduleDraw();
        },
        destroy() {
          destroy();
        },
      };
      resolve(session);
    }

    function scheduleDraw() {
      if (cancelled || drawQueued) return;
      if (!isVisible) return;
      drawQueued = true;
      if (options.animate && !reducedMotion) {
        frameId = requestAnimationFrame(renderFrame);
      } else {
        frameId = requestAnimationFrame(() => {
          renderFrame(0);
        });
      }
    }

    function renderFrame(now: number) {
      drawQueued = false;
      frameId = null;
      if (cancelled) return;
      if (!isVisible) return;

      if (!cssSize) return;

      const dpr = getDevicePixelRatio(options);
      if (sizeDirty || dpr !== lastDpr) {
        const size = resizeCanvas(canvas, cssSize, dpr);
        bufferWidth = size.width;
        bufferHeight = size.height;
        lastDpr = dpr;
        sizeDirty = false;
      }
      const width = bufferWidth;
      const height = bufferHeight;

      const quality = options.quality?.() ?? 0;
      const uniforms: Uniforms = {
        u_resolution: [width, height],
        u_time: options.animate && !reducedMotion ? now / 1000 : 0,
        u_quality: quality,
        u_scroll: options.animateOnScroll && !reducedMotion ? window.scrollY : 0,
        ...liveUniforms,
      };

      if (webgpuCtx) {
        drawWebGPU(webgpuCtx, canvas, uniforms);
      } else if (webglData) {
        webglData.gl.viewport(0, 0, width, height);
        applyWebGLUniforms(webglData.gl, webglData, uniforms);
        webglData.gl.drawArrays(webglData.gl.TRIANGLES, 0, 6);
      }

      if (canvas.dataset.ready !== "true") {
        canvas.dataset.ready = "true";
      }

      if (options.animate && !reducedMotion) {
        scheduleDraw();
      }
    }

    function onResize() {
      if (cancelled) return;
      sizeDirty = true;
      scheduleDraw();
    }

    function onResizeDebounced() {
      if (cancelled) return;
      if (resizeDebounceId !== null) clearTimeout(resizeDebounceId);
      resizeDebounceId = window.setTimeout(onResize, options.debounceResize ?? 0);
    }

    function onScroll() {
      if (!options.animateOnScroll || reducedMotion) return;
      scheduleDraw();
    }

    async function init() {
      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      reducedMotion = options.respectReducedMotion !== false && motionQuery.matches;
      const handleMotion = (e: MediaQueryListEvent) => {
        reducedMotion = options.respectReducedMotion !== false && e.matches;
        scheduleDraw();
      };
      motionQuery.addEventListener("change", handleMotion);

      const visibilityObserver =
        options.respectVisibility !== false
          ? new IntersectionObserver(
              ([entry]) => {
                isVisible = entry.isIntersecting;
                scheduleDraw();
              },
              { threshold: 0 },
            )
          : null;
      visibilityObserver?.observe(canvas);

      const resizeObserver = new ResizeObserver(([entry]) => {
        const box = entry.contentBoxSize?.[0];
        const next = box
          ? { width: box.inlineSize, height: box.blockSize }
          : { width: entry.contentRect.width, height: entry.contentRect.height };
        const isFirst = cssSize === null;
        cssSize = next;
        if (isFirst) onResize();
        else onResizeDebounced();
      });
      resizeObserver.observe(canvas);
      window.addEventListener("resize", onResizeDebounced, { passive: true });
      if (options.animateOnScroll) window.addEventListener("scroll", onScroll, { passive: true });

      cleanupFn = () => {
        motionQuery.removeEventListener("change", handleMotion);
        visibilityObserver?.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("resize", onResizeDebounced);
        if (options.animateOnScroll) window.removeEventListener("scroll", onScroll);
        if (webglData) {
          const { gl, program, positionBuffer } = webglData;
          gl.deleteBuffer(positionBuffer);
          const attachedShaders = gl.getAttachedShaders(program);
          gl.deleteProgram(program);
          if (attachedShaders) {
            for (const s of attachedShaders) gl.deleteShader(s);
          }
        }
        if (webgpuCtx) {
          webgpuCtx.device.destroy();
        }
      };

      if (shader.webgpuWGSL) {
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        try {
          let webgpuTimedOut = false;
          let gpuCleanup: WebGPUContext | null = null;
          try {
            gpuCleanup = await Promise.race([
              setupWebGPU(canvas, shader, options, () => cancelled || webgpuTimedOut),
              new Promise<null>((r) => {
                timeoutId = setTimeout(() => {
                  webgpuTimedOut = true;
                  r(null);
                }, options.webgpuTimeout ?? 250);
              }),
            ]);
          } finally {
            clearTimeout(timeoutId);
          }
          if (!cancelled && gpuCleanup) {
            webgpuCtx = gpuCleanup;
            resolveRenderer("webgpu");
            scheduleDraw();
            return;
          }
        } catch (error) {
          if (import.meta.env.DEV) {
            console.warn("WebGPU renderer init failed, falling back to WebGL", error);
          }
        }
      }

      if (cancelled) return;
      const wgl = setupWebGL(canvas, shader, options);
      if (!cancelled && wgl) {
        webglData = wgl;
        resolveRenderer("webgl");
        scheduleDraw();
        return;
      }

      if (!cancelled) {
        resolveRenderer("svg");
      }
    }

    init().catch(() => {
      if (!cancelled) resolveRenderer("svg");
    });
  });
}
