import type { Role } from "../model/types";
import { DEFAULT_SYSTEM_ID } from "../systems";

/** Query parameter for the highlighted role, e.g. `?rolle=OH`. */
export const ROLE_PARAM = "rolle";

export const systemPath = (systemId: string): string => `/${systemId}`;

export const scenePath = (systemId: string, sceneId: string, role?: Role): string =>
  `/${systemId}/${sceneId}${role ? `?${ROLE_PARAM}=${role}` : ""}`;

export const DEFAULT_PATH = systemPath(DEFAULT_SYSTEM_ID);
