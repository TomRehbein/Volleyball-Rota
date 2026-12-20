import { fourTwoBasic } from "./4-2-basic";
import { fourTwoLibero } from "./4-2-libero";
import { fourTwoSparrows } from "./4-2-sparrows";
import { fourTwoSpecialized } from "./4-2-specialized";
import { fourTwoSpecializedV2 } from "./4-2-specialized-v2";
import { withVariants } from "./variants";

const options = [fourTwoBasic, fourTwoLibero, fourTwoSparrows, fourTwoSpecialized, fourTwoSpecializedV2] as const;

export const fourTwo = withVariants({
  id: "4-2",
  name: "4-2",
  description: "Zwei Zuspieler · Der vordere Zuspieler stellt",
  variants: { variante: options },
  build: ({ variante }) => (options.find((option) => option.id === variante) ?? fourTwoBasic).scenes,
});
