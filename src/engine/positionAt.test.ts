import { describe, expect, it } from "vitest";
import type { Point, Scene, Track } from "../model/types";
import { positionAt, sceneDuration, trackDuration } from "./positionAt";

const expectPoint = (actual: Point, expected: Point): void => {
  expect(actual.x).toBeCloseTo(expected.x, 6);
  expect(actual.y).toBeCloseTo(expected.y, 6);
};

const linear: Track = {
  start: { x: 0, y: 0 },
  moves: [{ to: { x: 100, y: 50 }, at: 1000, duration: 1000 }],
};

describe("positionAt", () => {
  it("returns start before the first move", () => {
    expectPoint(positionAt(linear, 0), { x: 0, y: 0 });
    expectPoint(positionAt(linear, 999), { x: 0, y: 0 });
  });

  it("is at the midpoint halfway through an eased move", () => {
    expectPoint(positionAt(linear, 1500), { x: 50, y: 25 });
  });

  it("eases in (slower than linear at 25%)", () => {
    expect(positionAt(linear, 1250).x).toBeCloseTo(12.5, 6);
  });

  it("holds the target after the move ends", () => {
    expectPoint(positionAt(linear, 2000), { x: 100, y: 50 });
    expectPoint(positionAt(linear, 99999), { x: 100, y: 50 });
  });

  it("follows a quadratic Bézier with linear t for curved moves", () => {
    const start = { x: 10, y: 90 };
    const via = { x: 80, y: 20 };
    const to = { x: 50, y: -30 };
    const track: Track = { start, moves: [{ to, via, at: 0, duration: 800 }] };
    expectPoint(positionAt(track, 400), {
      x: 0.25 * start.x + 0.5 * via.x + 0.25 * to.x,
      y: 0.25 * start.y + 0.5 * via.y + 0.25 * to.y,
    });
    expectPoint(positionAt(track, 800), to);
  });

  it("lets a later move interrupt a running move without jumping", () => {
    const track: Track = {
      start: { x: 0, y: 0 },
      moves: [
        { to: { x: 100, y: 0 }, at: 0, duration: 1000 },
        { to: { x: 50, y: 100 }, at: 500, duration: 1000 },
      ],
    };
    const handover = { x: 50, y: 0 };
    const justBefore = positionAt(track, 499.999);
    expect(Math.hypot(justBefore.x - handover.x, justBefore.y - handover.y)).toBeLessThan(0.01);
    expectPoint(positionAt(track, 500), handover);
    expectPoint(positionAt(track, 1000), { x: 50, y: 50 });
    expectPoint(positionAt(track, 1500), { x: 50, y: 100 });
  });

  it("sorts unsorted moves by start time", () => {
    const track: Track = {
      start: { x: 0, y: 0 },
      moves: [
        { to: { x: 20, y: 20 }, at: 1000, duration: 500 },
        { to: { x: 10, y: 10 }, at: 0, duration: 500 },
      ],
    };
    expectPoint(positionAt(track, 750), { x: 10, y: 10 });
    expectPoint(positionAt(track, 1250), { x: 15, y: 15 });
    expectPoint(positionAt(track, 1500), { x: 20, y: 20 });
  });

  it("stays at start when there are no moves", () => {
    const track: Track = { start: { x: 42, y: 7 }, moves: [] };
    expectPoint(positionAt(track, 0), { x: 42, y: 7 });
    expectPoint(positionAt(track, 5000), { x: 42, y: 7 });
    expect(trackDuration(track)).toBe(0);
  });
});

describe("durations", () => {
  it("uses the latest move end, including the ball", () => {
    const scene: Scene = {
      id: "test",
      title: "Test",
      group: "Test",
      phase: "serve",
      players: [{ role: "S", position: 1, ...linear }],
      ball: { start: { x: 0, y: 0 }, moves: [{ to: { x: 1, y: 1 }, at: 1500, duration: 1000 }] },
    };
    expect(trackDuration(linear)).toBe(2000);
    expect(sceneDuration(scene)).toBe(2500);
  });
});
