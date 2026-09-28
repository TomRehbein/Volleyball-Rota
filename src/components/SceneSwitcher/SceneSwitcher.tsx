import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import type { GameSystem, Phase, Role, Scene } from "../../model/types";
import { PHASE_LABELS } from "../../model/phases";
import { groupScenes } from "../../model/scenes";
import { scenePath } from "../../app/paths";
import "./SceneSwitcher.css";

interface SceneSwitcherProps {
  system: GameSystem;
  scene: Scene;
  role?: Role;
}

/** Switching the group keeps the current phase if the target group has it. */
const sceneForPhase = (scenes: readonly Scene[], phase: Phase): Scene | undefined =>
  scenes.find((s) => s.phase === phase) ?? scenes[0];

/** Compact two-row navigation (group × phase) for small screens. */
export const SceneSwitcher = ({ system, scene, role }: SceneSwitcherProps) => {
  const groups = groupScenes(system.scenes);
  const siblings = groups.find(([group]) => group === scene.group)?.[1] ?? [];
  const groupListRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = groupListRef.current;
    const active = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !active) return;
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
  }, [scene.group]);

  return (
    <nav className="scene-switcher" aria-label="Szenen">
      <ul ref={groupListRef} className="scene-switcher__groups">
        {groups.map(([group, scenes]) => {
          const target = sceneForPhase(scenes, scene.phase);
          const active = group === scene.group;
          return (
            target && (
              <li key={group}>
                <Link
                  to={scenePath(system.id, target.id, role)}
                  className={`scene-switcher__chip${active ? " scene-switcher__chip--active" : ""}`}
                  aria-current={active ? "true" : undefined}
                >
                  {group}
                </Link>
              </li>
            )
          );
        })}
      </ul>

      {siblings.length > 1 && (
        <ul className="scene-switcher__phases">
          {siblings.map((s) => {
            const active = s.id === scene.id;
            return (
              <li key={s.id}>
                <Link
                  to={scenePath(system.id, s.id, role)}
                  className={`scene-switcher__phase${active ? " scene-switcher__phase--active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {PHASE_LABELS[s.phase]}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
};
