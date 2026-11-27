import { MESH_COLOR_GLSL, meshCentersAt } from "../mesh-background/mesh-background.shader";

const toGlslFloat = (value: number) => value.toFixed(8).replace(/0+$/, "").replace(/\.$/, ".0");

const glslVec2 = (value: readonly [number, number]) => `vec2(${value.map(toGlslFloat).join(", ")})`;

const normalize = ([x, y]: readonly [number, number]): [number, number] => {
  const length = Math.hypot(x, y);
  return [x / length, y / length];
};

export const GLASS_RIM_CONFIG = {
  refraction: 1.2,
  dispersion: 0.14,
  saturation: 1.3,
  gain: 1.25,
  lift: 0.03,
  light: normalize([-0.6, 0.8]),
  outerGlint: 0.5,
  innerGlint: 0.3,
  fresnel: 0.12,
  edge: 0.16,
  edgeLit: 0.45,
  shade: 0.35,
  shadeSoftness: 9,
  shadeReach: 48,
} as const;

export const VERTEX_SHADER = `
attribute vec2 a_position;

varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const [c1, c2, c3] = meshCentersAt(0);

export const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 v_uv;

uniform vec2 u_resolution;
uniform vec2 u_frame;
uniform vec2 u_rim;
uniform vec4 u_view;

const vec2 C1 = ${glslVec2(c1)};
const vec2 C2 = ${glslVec2(c2)};
const vec2 C3 = ${glslVec2(c3)};
const vec2 LIGHT = ${glslVec2(GLASS_RIM_CONFIG.light)};
const float REFRACTION = ${toGlslFloat(GLASS_RIM_CONFIG.refraction)};
const float DISPERSION = ${toGlslFloat(GLASS_RIM_CONFIG.dispersion)};
const float SATURATION = ${toGlslFloat(GLASS_RIM_CONFIG.saturation)};
const float GAIN = ${toGlslFloat(GLASS_RIM_CONFIG.gain)};
const float LIFT = ${toGlslFloat(GLASS_RIM_CONFIG.lift)};
const float OUTER_GLINT = ${toGlslFloat(GLASS_RIM_CONFIG.outerGlint)};
const float INNER_GLINT = ${toGlslFloat(GLASS_RIM_CONFIG.innerGlint)};
const float FRESNEL = ${toGlslFloat(GLASS_RIM_CONFIG.fresnel)};
const float EDGE = ${toGlslFloat(GLASS_RIM_CONFIG.edge)};
const float EDGE_LIT = ${toGlslFloat(GLASS_RIM_CONFIG.edgeLit)};
const float SHADE = ${toGlslFloat(GLASS_RIM_CONFIG.shade)};
const float SHADE_SOFTNESS = ${toGlslFloat(GLASS_RIM_CONFIG.shadeSoftness)};
const float SHADE_REACH = ${toGlslFloat(GLASS_RIM_CONFIG.shadeReach)};
${MESH_COLOR_GLSL}
// Signed distance to a rounded box centred on the origin: 0 on its edge, < 0 inside.
float roundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

// That box's outward normal at p.
vec2 roundedBoxNormal(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  vec2 n = q.x > 0.0 && q.y > 0.0 ? normalize(q) : (q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
  return n * vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
}

// The mesh under a point of the panel, in CSS pixels from its bottom left.
vec3 meshAt(vec2 framePos) {
  return meshColor(framePos / u_frame * u_view.xy + u_view.zw, C1, C2, C3);
}

void main() {
  float scale = u_resolution.y / u_frame.y;
  vec2 size = u_resolution / scale;
  vec2 pos = v_uv * size;
  float offset = (u_frame.x - size.x) * 0.5;
  float rim = u_rim.x;
  float aa = 1.0 / scale;

  vec2 p = pos - size * 0.5;
  float d = roundedBox(p, size * 0.5, u_rim.y);
  float inner = d + rim;

  // The panel beyond the shade, and the corners outside the frame's clip.
  if (inner < -SHADE_REACH || d > aa) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float shade = SHADE * exp(min(inner, 0.0) / SHADE_SOFTNESS);
  float pane = smoothstep(-aa, aa, inner);
  if (pane <= 0.0) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, shade);
    return;
  }

  // Across the rim: -1 on its inner edge, 0 on its crest, 1 on its outer edge.
  vec2 n = roundedBoxNormal(p, size * 0.5, u_rim.y);
  float s = clamp((d + rim * 0.5) / (rim * 0.5), -1.0, 1.0);
  float bend = sign(s) * (1.0 - sqrt(1.0 - s * s));

  vec2 shift = -n * bend * rim * REFRACTION;
  float spread = abs(bend) * DISPERSION;
  vec2 at = pos + vec2(offset, 0.0);
  vec3 glass = vec3(
    meshAt(at + shift * (1.0 - spread)).r,
    meshAt(at + shift).g,
    meshAt(at + shift * (1.0 + spread)).b
  );
  float luma = dot(glass, vec3(0.2126, 0.7152, 0.0722));
  glass = mix(vec3(luma), glass, SATURATION) * GAIN + LIFT;

  float lit = max(dot(n, LIGHT), 0.0);
  float away = max(-dot(n, LIGHT), 0.0);
  float glint =
    OUTER_GLINT * lit * lit * smoothstep(0.3, 1.0, s) +
    INNER_GLINT * away * away * (1.0 - smoothstep(-1.0, -0.3, s));
  float fresnel = FRESNEL * pow(abs(s), 6.0);
  float outerLine = (1.0 - smoothstep(0.0, 1.0, -d)) * (EDGE + EDGE_LIT * lit);
  float innerLine = (1.0 - smoothstep(0.0, 1.0, inner)) * (EDGE * 0.5 + EDGE_LIT * away);

  vec3 color = glass + glint + fresnel + outerLine + innerLine;
  // The mesh's own dither, so the pane bands no more than the panel.
  color += (hash12(floor(v_uv * u_resolution)) - 0.5) * 0.012;

  gl_FragColor = vec4(max(color, vec3(0.0)) * pane, pane + shade * (1.0 - pane));
}
`;
