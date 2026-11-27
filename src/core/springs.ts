/**
 * Closed-form damped springs — pure functions of time (no accumulated physics).
 *
 * Why: every frame must be reproducible when Remotion renders frames out of order
 * across parallel tabs. A spring here is the analytic step response of
 *   m·x'' + c·x' + k·x = 0  (from x0 → target, initial velocity v0).
 * A value that changes target several times is the SUM of one step response per change
 * ("stacked springs"), which keeps it a pure function of time.
 */
export type SpringConfig = {
  /** stiffness k */ stiffness?: number;
  /** damping c */ damping?: number;
  /** mass m */ mass?: number;
};

export const SPRINGS = {
  /** Critically damped: settles fast, no overshoot. Loads, UI settling. */
  critical: { stiffness: 170, damping: 26, mass: 1 },
  /** Tiny overshoot (~2%): premium UI, logos. */
  snappy: { stiffness: 260, damping: 26, mass: 1 },
  /** Gentle, slow, cinematic. */
  gentle: { stiffness: 60, damping: 15, mass: 1 },
  /** Visible overshoot; kinetic type slams. */
  bouncy: { stiffness: 220, damping: 14, mass: 1 },
  /** Heavy objects / camera. */
  heavy: { stiffness: 90, damping: 22, mass: 2 },
  /** Very soft drift. */
  drift: { stiffness: 30, damping: 12, mass: 1 },
} satisfies Record<string, Required<SpringConfig>>;

/** Normalised step response 0 → 1 at time t seconds (t<0 → 0). */
export function springStep(t: number, cfg: SpringConfig = SPRINGS.critical, v0 = 0): number {
  if (t <= 0) return 0;
  const k = cfg.stiffness ?? 170;
  const c = cfg.damping ?? 26;
  const m = cfg.mass ?? 1;
  const w0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  // x(t) = displacement from target, x(0) = -1 (start one unit away), x'(0) = v0
  const x0 = -1;
  let x: number;
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const A = x0;
    const B = (v0 + zeta * w0 * x0) / wd;
    x = Math.exp(-zeta * w0 * t) * (A * Math.cos(wd * t) + B * Math.sin(wd * t));
  } else if (zeta === 1) {
    x = Math.exp(-w0 * t) * (x0 + (v0 + w0 * x0) * t);
  } else {
    const s = Math.sqrt(zeta * zeta - 1);
    const r1 = -w0 * (zeta - s);
    const r2 = -w0 * (zeta + s);
    const C2 = (v0 - r1 * x0) / (r2 - r1);
    const C1 = x0 - C2;
    x = C1 * Math.exp(r1 * t) + C2 * Math.exp(r2 * t);
  }
  return 1 + x;
}

/** Approximate settle time (seconds) to within `epsilon` of the target. */
export function springSettleTime(cfg: SpringConfig = SPRINGS.critical, epsilon = 0.001): number {
  for (let t = 0; t < 20; t += 1 / 240) {
    let settled = true;
    for (let d = 0; d < 0.25; d += 1 / 120) {
      if (Math.abs(1 - springStep(t + d, cfg)) > epsilon) { settled = false; break; }
    }
    if (settled) return t;
  }
  return 20;
}

/** Spring between two values starting at `startFrame`. */
export function springValue(opts: {
  frame: number; fps: number; from?: number; to?: number; startFrame?: number; config?: SpringConfig; delay?: number;
}): number {
  const { frame, fps, from = 0, to = 1, startFrame = 0, config = SPRINGS.critical, delay = 0 } = opts;
  const t = (frame - startFrame - delay) / fps;
  return from + (to - from) * springStep(t, config);
}

export type SpringKey = { frame: number; value: number; config?: SpringConfig };

/**
 * Stacked springs: value starts at keys[0].value and, at each subsequent key frame,
 * springs toward the new value. Pure function of `frame`.
 */
export function stackedSpring(frame: number, fps: number, keys: SpringKey[], defaultConfig: SpringConfig = SPRINGS.critical): number {
  if (keys.length === 0) return 0;
  let v = keys[0].value;
  for (let i = 1; i < keys.length; i++) {
    const delta = keys[i].value - keys[i - 1].value;
    v += delta * springStep((frame - keys[i].frame) / fps, keys[i].config ?? defaultConfig);
  }
  return v;
}

/**
 * Two-edge spring ("liquid" indicator): leading edge uses a stiffer spring than the trailing
 * edge so the shape stretches in the direction of travel, then relaxes.
 */
export function stretchySpan(frame: number, fps: number, keys: Array<{ frame: number; start: number; end: number }>) {
  const lead = { stiffness: 320, damping: 28, mass: 1 };
  const trail = { stiffness: 140, damping: 22, mass: 1 };
  const startKeys = keys.map((k, i) => ({ frame: k.frame, value: k.start, config: i > 0 && k.start > keys[i - 1].start ? trail : lead }));
  const endKeys = keys.map((k, i) => ({ frame: k.frame, value: k.end, config: i > 0 && k.end > keys[i - 1].end ? lead : trail }));
  return { start: stackedSpring(frame, fps, startKeys), end: stackedSpring(frame, fps, endKeys) };
}
