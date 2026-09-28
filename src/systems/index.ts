import type { GameSystem } from "../model/types";
import { fourTwoBasic } from "./4-2-basic";
import { fourTwoLibero } from "./4-2-libero";
import { fourTwoSpecialized } from "./4-2-specialized";
import { fiveOneLibero } from "./5-1-libero";

export const SYSTEMS: readonly GameSystem[] = [fourTwoBasic, fourTwoLibero, fourTwoSpecialized, fiveOneLibero];

export const DEFAULT_SYSTEM_ID = "4-2-specialized";

export function getSystem(id: string): GameSystem | undefined {
  return SYSTEMS.find((system) => system.id === id);
}
