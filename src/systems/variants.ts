import type { GameSystem, Scene, VariantAxis, VariantOption, VariantOptions, VariantSelection } from "../model/types";
import { withFullRotation } from "./fullRotation";

export const VARIANT_AXES: readonly VariantAxis[] = ["annahme", "abwehr", "libero", "variante", "besetzung"];

export const VARIANT_AXIS_LABELS: Record<VariantAxis, string> = {
  annahme: "Annahme",
  abwehr: "Abwehr",
  libero: "Libero",
  variante: "Variante",
  besetzung: "Libero",
};

export const liberoOptions = [
  { id: "mit", label: "mit Lib", hint: "Der Libero übernimmt im Hinterfeld" },
  { id: "ohne", label: "ohne Lib", hint: "Der ausgewechselte Spieler bleibt im Feld" },
] as const;

export const variantText = (option: VariantOption, selected?: VariantSelection) =>
  selected?.besetzung === "ohne" && option.withoutLibero ? option.withoutLibero : option;

export const withoutLibero = (scenes: Scene[], role: "MB" | "S"): Scene[] =>
  scenes.map((scene) => ({
    ...scene,
    players: scene.players.map((player) => player.role === "L" ? { ...player, role } : player),
  }));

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
