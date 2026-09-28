import { describe, expect, it } from "vitest";
import type { CourtPosition } from "../model/types";
import { positionAt } from "../engine/positionAt";
import { courtPositionAt } from "../model/rules";
import { BENCH, rotate, rotationSteps } from "./fullRotation";
import { ALL_SYSTEMS } from "./index";
import { systemLabel } from "./testing";

const HOME_POSITIONS: readonly CourtPosition[] = [1, 2, 3, 4, 5, 6];

describe("rotate", () => {
  it("moves every player one position clockwise per turn", () => {
    expect(HOME_POSITIONS.map((p) => rotate(p, 1))).toEqual([6, 1, 2, 3, 4, 5]);
    expect(rotate(3, 6)).toBe(3);
  });
});

describe.each(ALL_SYSTEMS.map((s) => [systemLabel(s), s] as const))("full rotation of %s", (_id, system) => {
  const rotation = system.scenes.find((s) => s.phase === "rotation");
  const rallies = system.scenes.filter((s) => s.phase === "serve" || s.phase === "receive");
  const steps = rotationSteps(rallies);

  it("covers every serve and receive scene once", () => {
    expect(rotation).toBeDefined();
    expect(steps).toHaveLength(rallies.length);
  });

  it("puts every player on the scene's start spot whenever a scene begins", () => {
    for (const { scene, turns, offset } of steps) {
      HOME_POSITIONS.forEach((home, i) => {
        const slot = scene.players.find((p) => p.position === rotate(home, turns));
        const expected = slot?.role === "L" ? BENCH : slot?.start;
        const player = rotation?.players[i];
        expect(player && positionAt(player, offset), `${scene.id} home ${home}`).toEqual(expected);
      });
      const libero = rotation?.players.find((p) => p.role === "L");
      if (!libero) continue;
      const expectedLibero = scene.players.find((p) => p.role === "L")?.start ?? BENCH;
      expect(positionAt(libero, offset), `${scene.id} libero`).toEqual(expectedLibero);
    }
  });

  it("tracks every player's court position, and nobody's while on the bench", () => {
    for (const { scene, turns, offset } of steps) {
      HOME_POSITIONS.forEach((home, i) => {
        const player = rotation?.players[i];
        const slot = scene.players.find((p) => p.position === rotate(home, turns));
        const expected = slot?.role === "L" ? undefined : rotate(home, turns);
        expect(player && courtPositionAt(player, offset), `${scene.id} home ${home}`).toBe(expected);
      });
    }
  });

  it("replays every ball contact of every scene", () => {
    const total = steps.reduce((sum, { scene }) => sum + (scene.contacts?.length ?? 0), 0);
    expect(rotation?.contacts).toHaveLength(total);
  });
});
