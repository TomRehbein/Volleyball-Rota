import { Link } from "react-router";
import type { GameSystem, Role, Scene } from "../../model/types";
import { getSystem } from "../../systems";
import { VARIANT_AXES, VARIANT_AXIS_LABELS } from "../../systems/variants";
import { scenePath } from "../../app/paths";
import "./VariantPicker.css";

interface VariantPickerProps {
  system: GameSystem;
  scene: Scene;
  role?: Role;
}

/** One chip row per variant axis (Annahme, Abwehr); switching keeps the scene if the variant has it. */
export const VariantPicker = ({ system, scene, role }: VariantPickerProps) => {
  const axes = VARIANT_AXES.flatMap((axis) => {
    const options = system.variants?.[axis];
    return options && options.length > 1 ? [{ axis, options }] : [];
  });
  if (axes.length === 0) return null;

  const pathTo = (target: GameSystem): string =>
    scenePath(target, target.scenes.some((s) => s.id === scene.id) ? scene.id : (target.scenes[0]?.id ?? scene.id), role);

  return (
    <div className="variant-picker">
      {axes.map(({ axis, options }) => (
        <div key={axis} className="variant-picker__axis" role="group" aria-label={VARIANT_AXIS_LABELS[axis]}>
          <span className="variant-picker__label">{VARIANT_AXIS_LABELS[axis]}</span>
          <ul className="variant-picker__options">
            {options.map((option) => {
              const active = system.selected?.[axis] === option.id;
              const target = getSystem(system.id, { ...system.selected, [axis]: option.id }) ?? system;
              return (
                <li key={option.id}>
                  <Link
                    to={pathTo(target)}
                    replace
                    preventScrollReset
                    className="variant-picker__chip"
                    aria-current={active ? "true" : undefined}
                    title={option.hint}
                  >
                    {option.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};
