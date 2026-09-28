import { useId } from "react";
import { useNavigate } from "react-router";
import type { GameSystem, Role } from "../../model/types";
import { getSystem } from "../../systems";
import { scenePath, systemPath } from "../../app/paths";
import "./SystemSelect.css";

interface SystemSelectProps {
  systems: readonly GameSystem[];
  current: GameSystem;
  /** Kept when switching systems if the target system has a scene with the same id (variants likewise). */
  sceneId: string;
  role?: Role;
}

export const SystemSelect = ({ systems, current, sceneId, role }: SystemSelectProps) => {
  const id = useId();
  const navigate = useNavigate();

  const onChange = (systemId: string): void => {
    const target = getSystem(systemId, current.selected);
    if (!target) return;
    const scene = target.scenes.find((s) => s.id === sceneId) ?? target.scenes[0];
    navigate(scene ? scenePath(target, scene.id, role) : systemPath(target.id));
  };

  return (
    <div className="system-select">
      <label className="system-select__label" htmlFor={id}>
        System
      </label>
      <select
        id={id}
        className="system-select__input"
        value={current.id}
        onChange={(e) => onChange(e.currentTarget.value)}
      >
        {systems.map((system) => (
          <option key={system.id} value={system.id}>
            {system.name}
          </option>
        ))}
      </select>
    </div>
  );
};
