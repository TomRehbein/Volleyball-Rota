import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ALL_SYSTEMS } from "../../systems";
import { positionAt } from "../../engine/positionAt";
import type { Point, Scene } from "../../model/types";
import { DefenseOverlay, defenseAreas } from "./DefenseOverlay";

const renderAt = (scene: Scene, t: number) =>
  renderToStaticMarkup(
    <svg>
      <DefenseOverlay scene={scene} timeline={{ getTime: () => t, subscribe: () => () => {} }} />
    </svg>,
  );

// All areas are convex. Interior points lie on the same side of each directed edge.
const contains = (points: string, { x, y }: Point, mirror: boolean) => {
  const vertices = points.split(" ").map((pair) => pair.split(",").map(Number));
  return vertices.every(([a = 0, b = 0], i) => {
    const [c = 0, d = 0] = vertices[(i + 1) % vertices.length]!;
    return (c - a) * (y - b) >= (d - b) * ((mirror ? 100 - x : x) - a);
  });
};

for (const system of ALL_SYSTEMS) {
  it(`assigns floor defenders only through the dig in ${system.id} ${JSON.stringify(system.selected ?? {})}`, () => {
    for (const scene of system.scenes) {
      const defense = defenseAreas(scene);
      if (scene.phase !== "defense") {
        expect(defense).toBeUndefined();
        continue;
      }
      const attack = scene.contacts?.find((c) => c.action === "attack");
      const dig = scene.contacts?.find((c) => c.action === "dig");
      if (!defense || !attack || !dig) throw new Error(scene.id);
      const { areas, mirror } = defense;
      // Include both corners and check that no other area claims the back line.
      for (let x = 0; x <= 100; x++) {
        const owners = areas.filter((a) => contains(a.points, { x, y: 100 }, mirror)).map((a) => a.position);
        if (system.selected?.abwehr === "kurze-6") {
          expect(owners).toEqual(x === 50 ? [5, 1] : [x < 50 ? 5 : 1]);
        } else {
          expect(owners).toEqual([6]);
        }
      }
      const markup = renderAt(scene, attack.at);
      expect(markup.match(/<polygon/g)).toHaveLength(scene.id === "abwehr-mitte" ? 5 : 4);
      expect(renderAt(scene, dig.at)).toBe(markup);
      expect(renderAt(scene, dig.at + 1)).not.toContain("<polygon");
      for (const [i, player] of scene.players.entries()) {
        const spot = positionAt(player, attack.at);
        const area = areas.find((a) => a.position === player.position);
        if (spot.y < 10) {
          expect(area).toBeUndefined();
          continue;
        }
        if (!area) throw new Error(`Missing defender on ${player.position}`);
        expect(contains(area.points, spot, mirror)).toBe(true);
        if (dig.player === i) expect(contains(area.points, dig.point, mirror)).toBe(true);
      }
    }
  });
}
