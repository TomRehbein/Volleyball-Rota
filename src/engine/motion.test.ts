import { describe, expect, it } from "vitest";
import type { Ease, Pace } from "../model/types";
import { easeProgress, METERS_PER_UNIT, PACE_SPEED, paceDuration } from "./motion";

const EASES: readonly Ease[] = ["smooth", "in", "out", "linear"];

describe("easeProgress", () => {
  it.each(EASES)("%s goes from 0 to 1 and never backwards", (ease) => {
    expect(easeProgress(ease, 0, 1000)).toBeCloseTo(0, 9);
    expect(easeProgress(ease, 1, 1000)).toBeCloseTo(1, 9);
    let last = 0;
    for (let p = 0; p <= 1; p += 0.01) {
      const value = easeProgress(ease, p, 1000);
      expect(value).toBeGreaterThanOrEqual(last - 1e-9);
      last = value;
    }
  });

  it("is continuous at the ramp boundaries", () => {
    for (const ease of EASES) {
      for (let p = 0; p < 1; p += 0.001) {
        expect(Math.abs(easeProgress(ease, p + 0.001, 1000) - easeProgress(ease, p, 1000))).toBeLessThan(0.01);
      }
    }
  });

  it("starts slowly unless it is linear or starts at full speed", () => {
    expect(easeProgress("smooth", 0.1, 1000)).toBeLessThan(0.05);
    expect(easeProgress("in", 0.1, 1000)).toBeLessThan(0.05);
    expect(easeProgress("out", 0.1, 1000)).toBeGreaterThan(0.1);
  });
});

describe("paceDuration", () => {
  it.each(Object.keys(PACE_SPEED) as Pace[])("never exceeds the top speed of %s", (pace) => {
    const length = 60;
    const duration = paceDuration(length, pace, "smooth");
    const steps = 200;
    let peak = 0;
    for (let i = 0; i < steps; i++) {
      const a = easeProgress("smooth", i / steps, duration) * length;
      const b = easeProgress("smooth", (i + 1) / steps, duration) * length;
      peak = Math.max(peak, ((b - a) * METERS_PER_UNIT) / (duration / steps / 1000));
    }
    expect(peak).toBeLessThanOrEqual(PACE_SPEED[pace] * 1.01);
    expect(peak).toBeGreaterThan(PACE_SPEED[pace] * 0.95);
  });

  it("gets longer for slower paces", () => {
    expect(paceDuration(50, "walk", "smooth")).toBeGreaterThan(paceDuration(50, "sprint", "smooth"));
  });
});
