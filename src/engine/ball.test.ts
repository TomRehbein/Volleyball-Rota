import { describe, expect, it } from "vitest";
import type { Contact } from "../model/types";
import { ballAt, HOLD_MS, LAND_MS } from "./ball";

const contacts: Contact[] = [
  { at: 1000, action: "serve", point: { x: 80, y: 110 }, player: 0 },
  { at: 2000, action: "pass", point: { x: 50, y: 70 }, player: 1 },
  { at: 3000, action: "set", point: { x: 65, y: 15 }, player: 2 },
  { at: 3500, action: "land", point: { x: 10, y: -50 } },
];

describe("ballAt", () => {
  it("is hidden until the server picks up the ball", () => {
    expect(ballAt(contacts, 1000 - HOLD_MS - 1)).toBeUndefined();
    expect(ballAt(contacts, 1000 - HOLD_MS)?.ground).toEqual({ x: 80, y: 110 });
  });

  it("is exactly at each contact point", () => {
    for (const contact of contacts) expect(ballAt(contacts, contact.at)?.ground).toEqual(contact.point);
  });

  it("flies in a straight line on the floor and in an arc through the air", () => {
    const mid = ballAt(contacts, 2500);
    expect(mid?.ground.x).toBeCloseTo(57.5, 6);
    expect(mid?.ground.y).toBeCloseTo(42.5, 6);
    const start = ballAt(contacts, 2000)?.height ?? 0;
    const end = ballAt(contacts, 3000)?.height ?? 0;
    expect(mid?.height).toBeGreaterThan(Math.max(start, end));
  });

  it("lies on the floor briefly after landing, then disappears", () => {
    expect(ballAt(contacts, 3500 + LAND_MS)?.height).toBe(0);
    expect(ballAt(contacts, 3500 + LAND_MS + 1)).toBeUndefined();
  });
});
