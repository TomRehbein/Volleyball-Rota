import type { GameSystem, Scene, VariantAxis, VariantOptions, VariantSelection } from "../model/types";
import { withFullRotation } from "./fullRotation";

export const VARIANT_AXES: readonly VariantAxis[] = ["annahme", "abwehr", "libero", "variante"];

export const VARIANT_AXIS_LABELS: Record<VariantAxis, string> = {
  annahme: "Annahme",
  abwehr: "Abwehr",
  libero: "Libero",
  variante: "Variante",
};

/** Every option combination, e.g. W × lange 6, W × kurze 6, 4er × lange 6, … */
const combinations = (variants: VariantOptions): VariantSelection[] =>
  VARIANT_AXES.reduce<VariantSelection[]>(
    (selections, axis) => {
      const options = variants[axis];
      return options ? selections.flatMap((selection) => options.map((option) => ({ ...selection, [axis]: option.id }))) : selections;
    },
    [{}],
  );

/** The requested option per axis if the system offers it, its default otherwise. */
export const resolveSelection = (variants: VariantOptions, requested: VariantSelection): VariantSelection =>
  Object.fromEntries(
    VARIANT_AXES.flatMap((axis) => {
      const options = variants[axis];
      if (!options) return [];
      const option = options.find((o) => o.id === requested[axis]) ?? options[0];
      return [[axis, option.id]];
    }),
  );

export const isSameSelection = (a: VariantSelection = {}, b: VariantSelection = {}): boolean =>
  VARIANT_AXES.every((axis) => a[axis] === b[axis]);

/** Only non-default options without a path segment need a query parameter. */
export const variantParams = ({ variants, selected }: GameSystem): [VariantAxis, string][] =>
  VARIANT_AXES.flatMap((axis) => {
    const id = selected?.[axis];
    const inPath = axis === "variante" || axis === "libero";
    return id !== undefined && !inPath && variants?.[axis]?.[0].id !== id ? [[axis, id]] : [];
  });

interface VariantSystemSpec extends Omit<GameSystem, "scenes" | "selected"> {
  variants: VariantOptions;
  /** Scenes for one option per axis; serve and receive scenes feed the generated full rotation. */
  build: (selected: VariantSelection) => Scene[];
}

/** One system per option combination, each with its own full rotation; the first one uses every default. */
export const withVariants = ({ build, ...system }: VariantSystemSpec): [GameSystem, ...GameSystem[]] => {
  const [first, ...rest] = combinations(system.variants).map((selected) =>
    withFullRotation({ ...system, selected, scenes: build(selected) }),
  );
  if (!first) throw new Error(`System "${system.id}" has no variant combination`);
  return [first, ...rest];
};
