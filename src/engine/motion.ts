import type { Ease, Pace } from "../model/types";

/** The court is 9 m wide and 100 units wide. */
export const METERS_PER_UNIT = 0.09;

/** Top speed per pace in m/s. */
export const PACE_SPEED: Record<Pace, number> = {
  walk: 1.5,
  jog: 3,
  run: 4.5,
  sprint: 6,
};

/** Time to accelerate from standstill to top speed (and to stop again). */
export const RAMP_MS = 400;

/** Share of the move spent accelerating (and decelerating); capped so short moves still reach a cruise phase. */
const rampShare = (ease: Ease, duration: number): number => {
  if (duration <= 0) return 0;
  const share = RAMP_MS / duration;
  return ease === "smooth" ? Math.min(share, 0.45) : Math.min(share, 0.9);
};

/** Distance progress (0–1) after accelerating over the first `r` of the time, then cruising. */
const easeIn = (p: number, r: number): number => {
  if (r === 0) return p;
  const peak = 1 / (1 - r / 2);
  return p < r ? (peak * p * p) / (2 * r) : peak * (r / 2 + p - r);
};

/**
 * Maps time progress (0–1) to distance progress (0–1) with a trapezoidal speed profile:
 * players accelerate, run at constant top speed, then stop – instead of the constant ease-in-out wobble.
 */
export const easeProgress = (ease: Ease, p: number, duration: number): number => {
  const t = Math.min(Math.max(p, 0), 1);
  const r = rampShare(ease, duration);
  switch (ease) {
    case "linear":
      return t;
    case "in":
      return easeIn(t, r);
    case "out":
      return 1 - easeIn(1 - t, r);
    case "smooth": {
      if (r === 0) return t;
      const peak = 1 / (1 - r);
      if (t < r) return (peak * t * t) / (2 * r);
      if (t <= 1 - r) return peak * (r / 2 + t - r);
      return 1 - (peak * (1 - t) * (1 - t)) / (2 * r);
    }
  }
};

/** Duration so that the top speed of `pace` is not exceeded on a path of `length` units. */
export const paceDuration = (length: number, pace: Pace, ease: Ease): number => {
  const cruise = ((length * METERS_PER_UNIT) / PACE_SPEED[pace]) * 1000;
  const ramps = ease === "smooth" ? RAMP_MS : ease === "linear" ? 0 : RAMP_MS / 2;
  return Math.round(cruise + ramps);
};
