import { Link } from "react-router";
import type { GameSystem, Scene } from "../../model/types";
import { PHASE_LABELS } from "../../model/phases";
import { scenePath } from "../../app/paths";
import "./SceneNavigator.css";

interface SceneNavigatorProps {
  system: GameSystem;
  activeSceneId: string;
}

const groupScenes = (scenes: readonly Scene[]): [string, Scene[]][] => {
  const groups = new Map<string, Scene[]>();
  for (const scene of scenes) groups.set(scene.group, [...(groups.get(scene.group) ?? []), scene]);
  return [...groups];
};

export const SceneNavigator = ({ system, activeSceneId }: SceneNavigatorProps) => (
  <nav className="scene-nav" aria-label="Szenen">
    <ul className="scene-nav__groups">
      {groupScenes(system.scenes).map(([group, scenes]) => (
        <li key={group} className="scene-nav__group">
          <span className="scene-nav__label">{group}</span>
          <ul className="scene-nav__phases">
            {scenes.map((scene) => {
              const active = scene.id === activeSceneId;
              return (
                <li key={scene.id}>
                  <Link
                    to={scenePath(system.id, scene.id)}
                    className={`scene-nav__link${active ? " scene-nav__link--active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    aria-label={`${group} – ${PHASE_LABELS[scene.phase]}`}
                  >
                    {PHASE_LABELS[scene.phase]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  </nav>
);
