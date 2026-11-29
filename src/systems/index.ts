import type { GameSystem, VariantSelection } from "../model/types";
import { fourTwoBasic } from "./4-2-basic";
import { fourTwoLibero } from "./4-2-libero";
import { fourTwoSparrows } from "./4-2-sparrows";
import { fourTwoSpecialized } from "./4-2-specialized";
import { fourTwoSpecializedV2 } from "./4-2-specialized-v2";
import { fiveOneLibero } from "./5-1-libero";
import { sixTwo } from "./6-2";
import { sixZero } from "./6-0";
import { isSameSelection, resolveSelection } from "./variants";

/** Every system with all its variant combinations; the first entry of each is the default. */
const FAMILIES: readonly (readonly [GameSystem, ...GameSystem[]])[] = [
  sixZero,
  [fourTwoBasic],
  [fourTwoLibero],
  [fourTwoSparrows],
  [fourTwoSpecialized],
  [fourTwoSpecializedV2],
  [fiveOneLibero],
  [sixTwo],
];

/** One entry per system (default variants), in selector order. */
export const SYSTEMS: readonly GameSystem[] = FAMILIES.map(([system]) => system);

/** Every playable combination, e.g. for tests. */
export const ALL_SYSTEMS: readonly GameSystem[] = FAMILIES.flat();

/** The system the app opens with. */
export const DEFAULT_SYSTEM_ID = fourTwoBasic.id;

/** The system with the requested variants; unknown or missing options fall back to the default. */
export function getSystem(id: string, requested: VariantSelection = {}): GameSystem | undefined {
  const family = FAMILIES.find(([system]) => system.id === id);
  if (!family) return undefined;
  const selected = resolveSelection(family[0].variants ?? {}, requested);
  return family.find((system) => isSameSelection(system.selected, selected)) ?? family[0];
}
