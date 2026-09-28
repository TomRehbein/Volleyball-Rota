import type { GameSystem } from "../model/types";

/** Test title of a system variant, e.g. "6-0 annahme=w abwehr=kurze-6". */
export const systemLabel = ({ id, selected = {} }: GameSystem): string =>
  [id, ...Object.entries(selected).map(([axis, option]) => `${axis}=${option}`)].join(" ");
