import { describe, expect, it } from "vitest";
import { crossedStop, slowFactor } from "./useTimeline";

describe("learning mode", () => {
  it("stops at the first stop crossed in a frame", () => {
    expect(crossedStop([1000, 2000], 990, 1010)).toBe(1000);
    expect(crossedStop([1000, 2000], 900, 2500)).toBe(1000);
    expect(crossedStop([1000, 2000], 1010, 1020)).toBeUndefined();
  });

  it("does not stop again when resuming from a stop", () => {
    expect(crossedStop([1000], 1000, 1016)).toBeUndefined();
  });

  it("slows down around contacts only", () => {
    expect(slowFactor([1000], 800)).toBeLessThan(1);
    expect(slowFactor([1000], 1100)).toBeLessThan(1);
    expect(slowFactor([1000], 400)).toBe(1);
    expect(slowFactor([], 1000)).toBe(1);
  });
});
