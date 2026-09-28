import { describe, expect, it } from "vitest";
import type { Point, Scene, Track } from "../model/types";
import { activeMoveIndex, positionAt, sceneDuration, trackDuration } from "./positionAt";

const expectPoint = (actual: Point, expected: Point, digits = 6): void => {
  expect(actual.x).toBeCloseTo(expected.x, digits);
  expect(actual.y).toBeCloseTo(expected.y, digits);
};

const straight: Track = {
  start: { x: 0, y: 0 },
  moves: [{ to: { x: 100, y: 50 }, at: 1000, duration: 1000 }],
};

describe("positionAt", () => {
  it("returns start before the first move", () => {
    expectPoint(positionAt(straight, 0), { x: 0, y: 0 });
    expectPoint(positionAt(straight, 999), { x: 0, y: 0 });
  });

  it("is at the midpoint halfway through a smooth move", () => {
    expectPoint(positionAt(straight, 1500), { x: 50, y: 25 }, 3);
  });

  it("accelerates at the start and brakes at the end", () => {
    expect(positionAt(straight, 1100).x).toBeLessThan(10);
    expect(positionAt(straight, 1900).x).toBeGreaterThan(90);
  });

  it("runs at constant speed between the ramps", () => {
    const a = positionAt(straight, 1450).x;
    const b = positionAt(straight, 1500).x;
    const c = positionAt(straight, 1550).x;
    expect(b - a).toBeCloseTo(c - b, 6);
  });

  it("holds the target after the move ends", () => {
    expectPoint(positionAt(straight, 2000), { x: 100, y: 50 });
    expectPoint(positionAt(straight, 99999), { x: 100, y: 50 });
  });

  it("curves through every waypoint without stopping there", () => {
    const via = [{ x: 80, y: 20 }];
    const track: Track = { start: { x: 10, y: 90 }, moves: [{ to: { x: 50, y: -30 }, via, at: 0, duration: 1000 }] };
    let closest = Infinity;
    let closestAt = 0;
    for (let t = 0; t <= 1000; t += 5) {
      const p = positionAt(track, t);
      const d = Math.hypot(p.x - 80, p.y - 20);
      if (d < closest) [closest, closestAt] = [d, t];
    }
    expect(closest).toBeLessThan(1);
    const before = positionAt(track, closestAt - 20);
    const after = positionAt(track, closestAt + 20);
    expect(Math.hypot(after.x - before.x, after.y - before.y)).toBeGreaterThan(3);
  });

  it("lets a later move interrupt a running move without jumping", () => {
    const track: Track = {
      start: { x: 0, y: 0 },
      moves: [
        { to: { x: 100, y: 0 }, at: 0, duration: 1000 },
        { to: { x: 50, y: 100 }, at: 500, duration: 1000 },
      ],
    };
    const handover = positionAt({ start: track.start, moves: [track.moves[0]!] }, 500);
    const justBefore = positionAt(track, 499.999);
    expect(Math.hypot(justBefore.x - handover.x, justBefore.y - handover.y)).toBeLessThan(0.01);
    expectPoint(positionAt(track, 500), handover);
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
    expectPoint(positionAt(track, 1250), { x: 15, y: 15 }, 3);
    expectPoint(positionAt(track, 1500), { x: 20, y: 20 });
  });

  it("stays at start when there are no moves", () => {
    const track: Track = { start: { x: 42, y: 7 }, moves: [] };
    expectPoint(positionAt(track, 0), { x: 42, y: 7 });
    expectPoint(positionAt(track, 5000), { x: 42, y: 7 });
    expect(trackDuration(track)).toBe(0);
  });

  it("reports the running move", () => {
    expect(activeMoveIndex(straight, 500)).toBeUndefined();
    expect(activeMoveIndex(straight, 1500)).toBe(0);
    expect(activeMoveIndex(straight, 2500)).toBeUndefined();
  });
});

describe("durations", () => {
  it("uses the latest move end or ball contact", () => {
    const scene: Scene = {
      id: "test",
      title: "Test",
      group: "Test",
      phase: "serve",
      players: [{ role: "S", position: 1, ...straight }],
      contacts: [
        { at: 1000, action: "serve", point: { x: 0, y: 0 }, player: 0 },
        { at: 2500, action: "land", point: { x: 50, y: -50 } },
      ],
    };
    expect(trackDuration(straight)).toBe(2000);
    expect(sceneDuration(scene)).toBe(2500);
  });
});
