import { Link, useNavigate } from "react-router";
import type { GameSystem, Role, Scene } from "../../model/types";
import { getSystem } from "../../systems";
import { VARIANT_AXES, VARIANT_AXIS_LABELS, variantText } from "../../systems/variants";
import { scenePath } from "../../app/paths";
import "./VariantPicker.css";

interface VariantPickerProps {
  system: GameSystem;
  scene: Scene;
  role?: Role;
}

/** One chip row per variant axis (Annahme, Abwehr); switching keeps the scene if the variant has it. */
export const VariantPicker = ({ system, scene, role }: VariantPickerProps) => {
  const navigate = useNavigate();
  const without = system.selected?.besetzung === "ohne";
  const axes = VARIANT_AXES.flatMap((axis) => {
    if (axis === "besetzung") return [];
    const options = system.variants?.[axis];
    const axisLabel = axis === "libero" && without ? "Mitte" : VARIANT_AXIS_LABELS[axis];
    return options && options.length > 1 ? [{ axis, options, axisLabel }] : [];
  });
  if (axes.length === 0) return null;

  const pathTo = (target: GameSystem): string =>
    scenePath(target, target.scenes.some((s) => s.id === scene.id) ? scene.id : (target.scenes[0]?.id ?? scene.id), role);

  const toggle = system.variants?.besetzung && getSystem(system.id, { ...system.selected, besetzung: without ? "mit" : "ohne" });

  return (
    <div className="variant-picker">
      {axes.map(({ axis, options, axisLabel }) => (
        <div key={axis} className="variant-picker__axis" role="group" aria-label={axisLabel}>
          <span className="variant-picker__label">{axisLabel}</span>
          <ul className="variant-picker__options">
            {options.map((option) => {
              const { label, hint } = variantText(option, system.selected);
              const active = system.selected?.[axis] === option.id;
              const target = getSystem(system.id, { ...system.selected, [axis]: option.id }) ?? system;
              return (
                <li key={option.id}>
                  <Link
                    to={pathTo(target)}
                    preventScrollReset
                    className="variant-picker__chip"
                    aria-current={active ? "true" : undefined}
                    title={hint}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            {toggle && (
              <li>
                <button
                  type="button"
                  role="switch"
                  aria-checked={without}
                  title={without ? "Libero einsetzen" : "Ohne Libero spielen"}
                  className="variant-picker__chip variant-picker__switch"
                  onClick={() => navigate(pathTo(toggle), { preventScrollReset: true })}
                >
                  ohne Lib
                </button>
              </li>
            )}
          </ul>
        </div>
      ))}
    </div>
  );
};
