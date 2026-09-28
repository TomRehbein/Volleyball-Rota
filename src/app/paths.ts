import { DEFAULT_SYSTEM_ID } from "../systems";

export const systemPath = (systemId: string): string => `/${systemId}`;

export const scenePath = (systemId: string, sceneId: string): string => `/${systemId}/${sceneId}`;

export const DEFAULT_PATH = systemPath(DEFAULT_SYSTEM_ID);
