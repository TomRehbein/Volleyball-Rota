import type { Scene } from "./types";

/** Groups scenes by `group`, keeping the order of first appearance. */
export const groupScenes = (scenes: readonly Scene[]): [string, Scene[]][] => {
  const groups = new Map<string, Scene[]>();
  for (const scene of scenes) groups.set(scene.group, [...(groups.get(scene.group) ?? []), scene]);
  return [...groups];
};
