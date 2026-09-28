import type { GameSystem, Scene } from "../model/types";
import { withFullRotation } from "./fullRotation";
import { fiveOneLibero } from "./5-1-libero";

/** The 5-1 rotations with the setter in the back row; in the 6-2 these are the only three. */
const SETTER_BACK_ROW_GROUPS: readonly string[] = ["S auf 1", "S auf 6", "S auf 5"];

/** The 5-1 diagonal becomes the second setter: attacks on the right while in the front row, sets once in the back row. */
const withSecondSetter = (scene: Scene): Scene => ({
  ...scene,
  players: scene.players.map((player) => (player.role === "OPP" ? { ...player, role: "S" } : player)),
});

export const sixTwo: GameSystem = withFullRotation({
  id: "6-2",
  name: "6-2",
  description: "Zwei Zuspieler · Zuspiel immer aus dem Hinterfeld, vorne drei Angreifer · Libero für die Mitte",
  scenes: fiveOneLibero.scenes
    .filter((scene) => scene.phase === "defense" || (scene.phase !== "rotation" && SETTER_BACK_ROW_GROUPS.includes(scene.group)))
    .map(withSecondSetter),
});
