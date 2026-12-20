import type { GameSystem, Role, VariantSelection } from "../model/types";
import { DEFAULT_SYSTEM_ID, getSystem } from "../systems";
import { variantParams, VARIANT_AXES } from "../systems/variants";

/** Query parameter for the highlighted role, e.g. `?rolle=OH`. */
export const ROLE_PARAM = "rolle";

export const systemPath = (systemId: string): string => systemId === "5-1-libero" ? "/5-1" : `/${systemId}`;

const variantPaths = [
  { axis: "variante", id: "specialized-v2", slug: "spezialisiert" },
  { axis: "variante", id: "specialized", slug: "klassisch" },
  { axis: "variante", id: "sparrows", slug: "tsc-sparrows" },
  { axis: "libero", id: "5", slug: "l-auf-5" },
  { axis: "libero", id: "6", slug: "l-auf-6" },
  { axis: "libero", id: "ohne", slug: "ohne-l" },
] as const;

export const systemFromPath = (systemId: string, segment: string | undefined, params: URLSearchParams) => {
  const id = systemId === "5-1" ? "5-1-libero" : systemId;
  const requested = variantsFromParams(params);
  const option = variantPaths.find(({ slug }) => slug === segment);
  if (option) requested[option.axis] = option.id;
  return getSystem(id, requested);
};

/** Scene URL with the selected variants, e.g. `/6-0/jede-rotation-receive?annahme=4er`. */
export const scenePath = (system: GameSystem, sceneId: string, role?: Role): string => {
  const query = new URLSearchParams([...variantParams(system), ...(role ? [[ROLE_PARAM, role]] : [])]).toString();
  const option = variantPaths.find(({ axis, id }) => system.selected?.[axis] === id);
  const base = systemPath(system.id);
  return `${base}${option ? "/" + option.slug : ""}/${sceneId}${query ? `?${query}` : ""}`;
};

/** Variant options requested in the URL query, e.g. `?annahme=w&abwehr=kurze-6`. */
export const variantsFromParams = (params: URLSearchParams): VariantSelection =>
  Object.fromEntries(VARIANT_AXES.flatMap((axis) => {
    const id = params.get(axis);
    return id === null ? [] : [[axis, id]];
  }));

export const DEFAULT_PATH = systemPath(DEFAULT_SYSTEM_ID);
