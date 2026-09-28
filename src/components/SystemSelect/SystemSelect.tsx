import { useId } from "react";
import { useNavigate } from "react-router";
import type { GameSystem } from "../../model/types";
import { scenePath, systemPath } from "../../app/paths";
import "./SystemSelect.css";

interface SystemSelectProps {
  systems: readonly GameSystem[];
  current: GameSystem;
  /** Kept when switching systems if the target system has a scene with the same id. */
  sceneId: string;
}

export const SystemSelect = ({ systems, current, sceneId }: SystemSelectProps) => {
  const id = useId();
  const navigate = useNavigate();

  const onChange = (systemId: string): void => {
    const target = systems.find((s) => s.id === systemId);
    if (!target) return;
    navigate(target.scenes.some((s) => s.id === sceneId) ? scenePath(target.id, sceneId) : systemPath(target.id));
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
