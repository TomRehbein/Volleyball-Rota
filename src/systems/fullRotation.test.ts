import { describe, expect, it } from "vitest";
import type { CourtPosition } from "../model/types";
import { positionAt } from "../engine/positionAt";
import { BENCH, rotate, rotationSteps } from "./fullRotation";
import { SYSTEMS } from "./index";

const HOME_POSITIONS: readonly CourtPosition[] = [1, 2, 3, 4, 5, 6];

describe("rotate", () => {
  it("moves every player one position clockwise per turn", () => {
    expect(HOME_POSITIONS.map((p) => rotate(p, 1))).toEqual([6, 1, 2, 3, 4, 5]);
    expect(rotate(3, 6)).toBe(3);
  });
});

describe.each(SYSTEMS.map((s) => [s.id, s] as const))("full rotation of %s", (_id, system) => {
  const rotation = system.scenes.find((s) => s.phase === "rotation");
  const steps = rotationSteps(system.scenes.filter((s) => s.phase !== "rotation"));

  it("covers every serve and receive scene once", () => {
    expect(rotation).toBeDefined();
    expect(steps).toHaveLength(system.scenes.length - 1);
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
      const expectedLibero = scene.players.find((p) => p.role === "L")?.start ?? BENCH;
      expect(libero && positionAt(libero, offset), `${scene.id} libero`).toEqual(expectedLibero);
    }
  });
});
