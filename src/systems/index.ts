import type { GameSystem } from "../model/types";
import { fourTwoBasic } from "./4-2-basic";
import { fourTwoLibero } from "./4-2-libero";
import { fourTwoSparrows } from "./4-2-sparrows";
import { fourTwoSpecialized } from "./4-2-specialized";
import { fiveOneLibero } from "./5-1-libero";
import { sixTwo } from "./6-2";

export const SYSTEMS: readonly [GameSystem, ...GameSystem[]] = [
  fourTwoBasic,
  fourTwoLibero,
  fourTwoSparrows,
  fourTwoSpecialized,
  fiveOneLibero,
  sixTwo,
];

/** The first system in the list is the one the app opens with. */
export const DEFAULT_SYSTEM_ID = SYSTEMS[0].id;

export function getSystem(id: string): GameSystem | undefined {
  return SYSTEMS.find((system) => system.id === id);
}
