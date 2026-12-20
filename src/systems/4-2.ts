import { fourTwoSparrows } from "./4-2-sparrows";
import { fourTwoSpecialized } from "./4-2-specialized";
import { fourTwoSpecializedV2 } from "./4-2-specialized-v2";
import { liberoOptions, withoutLibero, withVariants } from "./variants";

const options = [fourTwoSpecializedV2, fourTwoSpecialized, fourTwoSparrows] as const;

export const fourTwo = withVariants({
  id: "4-2",
  name: "4-2",
  description: "Zwei Zuspieler · Der vordere Zuspieler stellt",
  variants: { variante: options, besetzung: liberoOptions },
  build: ({ variante, besetzung }) => {
    const option = options.find((item) => item.id === variante) ?? options[0];
    return besetzung === "ohne" ? withoutLibero(option.scenes, option === fourTwoSparrows ? "S" : "MB") : option.scenes;
  },
});
