import type { GameSystem, Scene } from "../model/types";
import { withFullRotation } from "./fullRotation";
import { fiveOneDefense } from "./5-1-defense";
import { fiveOneRotations } from "./5-1-libero";

/**
 * The 5-1 rotations with the setter in the back row; in the 6-2 these are the only three.
 * Both setters are named, since "S auf 1" alone is ambiguous with two of them.
 */
const SETTER_BACK_ROW_GROUPS: ReadonlyMap<string, string> = new Map([
  ["S auf 1", "S auf 1 & 4"],
  ["S auf 6", "S auf 6 & 3"],
  ["S auf 5", "S auf 5 & 2"],
]);

/** The 5-1 diagonal becomes the second setter: attacks on the right while in the front row, sets once in the back row. */
const withSecondSetter = (scene: Scene): Scene => {
  const group = SETTER_BACK_ROW_GROUPS.get(scene.group) ?? scene.group;
  return {
    ...scene,
    group,
    title: scene.title.replace(scene.group, group),
    players: scene.players.map((player) => (player.role === "OPP" ? { ...player, role: "S" } : player)),
  };
};

export const sixTwo: GameSystem = withFullRotation({
  id: "6-2",
  name: "6-2",
  description: "Zwei Zuspieler · Zuspiel immer aus dem Hinterfeld, vorne drei Angreifer · Libero für die Mitte",
  scenes: [
    ...fiveOneRotations("6").filter((scene) => SETTER_BACK_ROW_GROUPS.has(scene.group)),
    ...fiveOneDefense("5"),
  ].map(withSecondSetter),
});
