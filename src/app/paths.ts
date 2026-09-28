import type { GameSystem, Role, VariantSelection } from "../model/types";
import { DEFAULT_SYSTEM_ID } from "../systems";
import { nonDefaultVariants, VARIANT_AXES } from "../systems/variants";

/** Query parameter for the highlighted role, e.g. `?rolle=OH`. */
export const ROLE_PARAM = "rolle";

export const systemPath = (systemId: string): string => `/${systemId}`;

/** Scene URL; variants other than the default go into the query, e.g. `/6-0/jede-rotation-receive?annahme=4er`. */
export const scenePath = (system: GameSystem, sceneId: string, role?: Role): string => {
  const query = new URLSearchParams([...nonDefaultVariants(system), ...(role ? [[ROLE_PARAM, role]] : [])]).toString();
  return `/${system.id}/${sceneId}${query ? `?${query}` : ""}`;
};

/** Variant options requested in the URL query, e.g. `?annahme=w&abwehr=kurze-6`. */
export const variantsFromParams = (params: URLSearchParams): VariantSelection =>
  Object.fromEntries(VARIANT_AXES.flatMap((axis) => {
    const id = params.get(axis);
    return id === null ? [] : [[axis, id]];
  }));

export const DEFAULT_PATH = systemPath(DEFAULT_SYSTEM_ID);
