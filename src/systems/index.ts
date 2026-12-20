import type { GameSystem, VariantSelection } from "../model/types";
import { fourTwo } from "./4-2";
import { fiveOneLibero } from "./5-1-libero";
import { sixTwo } from "./6-2";
import { sixZero } from "./6-0";
import { isSameSelection, resolveSelection } from "./variants";

/** Every system with all its variant combinations; the first entry of each is the default. */
const FAMILIES: readonly (readonly [GameSystem, ...GameSystem[]])[] = [
  sixZero,
  fourTwo,
  fiveOneLibero,
  [sixTwo],
];

/** One entry per system (default variants), in selector order. */
export const SYSTEMS: readonly GameSystem[] = FAMILIES.map(([system]) => system);

/** Every playable combination, e.g. for tests. */
export const ALL_SYSTEMS: readonly GameSystem[] = FAMILIES.flat();

/** The system the app opens with. */
export const DEFAULT_SYSTEM_ID = fourTwo[0].id;

/** The system with the requested variants; unknown or missing options fall back to the default. */
export function getSystem(id: string, requested: VariantSelection = {}): GameSystem | undefined {
  // Bookmarks from before the five 4-2 systems shared one selector entry.
  if (id === "4-2-basic" || id === "4-2-libero") return fourTwo[0];
  if (id.startsWith("4-2-")) return fourTwo.find((system) => id === `4-2-${system.selected?.variante}`);
  const family = FAMILIES.find(([system]) => system.id === id);
  if (!family) return undefined;
  const selected = resolveSelection(family[0].variants ?? {}, requested);
  return family.find((system) => isSameSelection(system.selected, selected)) ?? family[0];
}
