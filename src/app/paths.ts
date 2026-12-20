import type { GameSystem, Role, VariantSelection } from "../model/types";
import { DEFAULT_SYSTEM_ID, getSystem } from "../systems";
import { VARIANT_AXES } from "../systems/variants";

/** Query parameter for the highlighted role, e.g. `?rolle=OH`. */
export const ROLE_PARAM = "rolle";

export const systemPath = (systemId: string): string => systemId === "5-1-libero" ? "/5-1" : `/${systemId}`;

const variantPaths = [
  { axis: "annahme", id: "w", slug: "w-form" },
  { axis: "annahme", id: "4er", slug: "4er" },
  { axis: "annahme", id: "3er", slug: "3er" },
  { axis: "abwehr", id: "lange-6", slug: "lange-6" },
  { axis: "abwehr", id: "kurze-6", slug: "kurze-6" },
  { axis: "variante", id: "specialized-v2", slug: "spezialisiert" },
  { axis: "variante", id: "specialized", slug: "klassisch" },
  { axis: "variante", id: "sparrows", slug: "tsc-sparrows" },
  { axis: "libero", id: "5", slug: "l-auf-5" },
  { axis: "libero", id: "6", slug: "l-auf-6" },
  { axis: "besetzung", id: "ohne", slug: "ohne-lib" },
] as const;

export const systemFromPath = (systemId: string, segments: readonly (string | undefined)[], params: URLSearchParams) => {
  const id = systemId === "5-1" ? "5-1-libero" : systemId;
  const requested = variantsFromParams(params);
  // Older 5-1 links without a libero always put the middle blocker on 6.
  if (id === "5-1-libero" && (requested.libero === "ohne" || segments.includes("ohne-l"))) {
    requested.libero = "6";
    requested.besetzung = "ohne";
  }
  for (const segment of segments) {
    if (id === "5-1-libero" && (segment === "m-auf-5" || segment === "m-auf-6")) {
      requested.libero = segment === "m-auf-5" ? "5" : "6";
      requested.besetzung = "ohne";
    }
    const option = variantPaths.find(({ slug }) => slug === segment);
    if (option) requested[option.axis] = option.id;
  }
  return getSystem(id, requested);
};

/** Scene URL with the selected variants, e.g. `/6-0/4er/lange-6/jede-rotation-receive`. */
export const scenePath = (system: GameSystem, sceneId: string, role?: Role): string => {
  const slugs = system.selected?.libero && system.selected.besetzung === "ohne"
    ? [`m-auf-${system.selected.libero}`]
    : variantPaths.filter(({ axis, id }) => system.selected?.[axis] === id).map(({ slug }) => slug);
  const path = [systemPath(system.id), ...slugs, sceneId].join("/");
  return role ? `${path}?${ROLE_PARAM}=${role}` : path;
};

/** Variant options requested in the URL query, e.g. `?annahme=w&abwehr=kurze-6`. */
const variantsFromParams = (params: URLSearchParams): VariantSelection =>
  Object.fromEntries(VARIANT_AXES.flatMap((axis) => {
    const id = params.get(axis);
    return id === null ? [] : [[axis, id]];
  }));

export const DEFAULT_PATH = systemPath(DEFAULT_SYSTEM_ID);
