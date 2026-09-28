import { describe, expect, it } from "vitest";
import { buildPath, pathData, pointAtLength, subPathData, tangentAtLength } from "./path";

describe("buildPath", () => {
  it("is a straight line between two points", () => {
    const path = buildPath([{ x: 0, y: 0 }, { x: 30, y: 40 }]);
    expect(path.length).toBeCloseTo(50, 6);
    const mid = pointAtLength(path, 25);
    expect(mid.x).toBeCloseTo(15, 6);
    expect(mid.y).toBeCloseTo(20, 6);
  });

  it("passes through every waypoint", () => {
    const points = [{ x: 0, y: 0 }, { x: 50, y: 10 }, { x: 60, y: 60 }, { x: 0, y: 90 }];
    const path = buildPath(points);
    for (const point of points) {
      expect(path.samples.some((s) => Math.hypot(s.x - point.x, s.y - point.y) < 1e-6)).toBe(true);
    }
  });

  it("ignores duplicate points", () => {
    const path = buildPath([{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 10, y: 0 }]);
    expect(path.segments).toHaveLength(1);
    expect(path.length).toBeCloseTo(10, 6);
  });

  it("clamps lookups to the path", () => {
    const path = buildPath([{ x: 0, y: 0 }, { x: 10, y: 0 }]);
    expect(pointAtLength(path, -5)).toEqual({ x: 0, y: 0 });
    expect(pointAtLength(path, 99)).toEqual({ x: 10, y: 0 });
  });

  it("knows the direction of travel", () => {
    const path = buildPath([{ x: 0, y: 0 }, { x: 0, y: 10 }]);
    expect(tangentAtLength(path, 5)).toEqual({ x: 0, y: 1 });
    expect(tangentAtLength(buildPath([{ x: 1, y: 1 }]), 0)).toBeUndefined();
  });
});

describe("path data", () => {
  it("uses cubic curves", () => {
    expect(pathData(buildPath([{ x: 0, y: 0 }, { x: 50, y: 10 }, { x: 60, y: 60 }]))).toMatch(/^M0 0 C.* C.*60 60$/);
  });

  it("cuts out a part of the path", () => {
    const path = buildPath([{ x: 0, y: 0 }, { x: 100, y: 0 }]);
    const d = subPathData(path, 25, 75);
    expect(d.startsWith("M25 0 L")).toBe(true);
    expect(d.endsWith(" L75 0")).toBe(true);
    expect(subPathData(path, 50, 50)).toBe("");
  });
});
