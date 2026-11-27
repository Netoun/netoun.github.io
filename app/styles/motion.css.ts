export const SIGNATURE_CURVE = [0.22, 1, 0.36, 1] as const;

export const motion = {
  duration: {
    fast: "150ms",
    base: "300ms",
    slow: "600ms",
  },
  easing: {
    signature: `cubic-bezier(${SIGNATURE_CURVE.join(", ")})`,
    out: "ease-out",
  },
  staggerStep: "70ms",
  press: "scale(0.96)",
} as const;

export const arrival = {
  commandDelay: 100,
  commandDuration: 450,
  output: 600,
} as const;
