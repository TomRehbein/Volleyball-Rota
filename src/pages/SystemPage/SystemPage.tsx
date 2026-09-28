import type { GameSystem, Role, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { SYSTEMS } from "../../systems";
import { sceneDuration } from "../../engine/positionAt";
import { useTimeline } from "../../engine/useTimeline";
import { scenePath } from "../../app/paths";
import { Court } from "../../components/Court/Court";
import { PlaybackControls } from "../../components/PlaybackControls/PlaybackControls";
import { SystemSelect } from "../../components/SystemSelect/SystemSelect";
import { SceneNavigator } from "../../components/SceneNavigator/SceneNavigator";
import { ScenePager } from "../../components/ScenePager/ScenePager";
import { RoleLegend } from "../../components/RoleLegend/RoleLegend";
import { useSceneKeyboard } from "./useSceneKeyboard";
import { useDocumentTitle } from "./useDocumentTitle";
import "./SystemPage.css";

interface SystemPageProps {
  system: GameSystem;
  scene: Scene;
}

const ROLE_ORDER = Object.keys(ROLES) as Role[];

const rolesIn = (scene: Scene): Role[] =>
  ROLE_ORDER.filter((role) => scene.players.some((player) => player.role === role));

export const SystemPage = ({ system, scene }: SystemPageProps) => {
  const index = system.scenes.indexOf(scene);
  const prev = system.scenes[index - 1];
  const next = system.scenes[index + 1];
  const prevPath = prev && scenePath(system.id, prev.id);
  const nextPath = next && scenePath(system.id, next.id);

  const timeline = useTimeline(sceneDuration(scene), { autoplay: true, resetKey: `${system.id}/${scene.id}` });
  useSceneKeyboard({ prevPath, nextPath, togglePlayback: timeline.toggle });
  useDocumentTitle(`${scene.title} · ${system.name} · Volleyball Rota`);

  return (
    <>
      <header className="app-header">
        <div className="app-header__row">
          <h1 className="app-header__title">Volleyball Rota</h1>
          <SystemSelect systems={SYSTEMS} current={system} sceneId={scene.id} />
        </div>
        <p className="app-header__description">{system.description}</p>
      </header>

      <main className="system-page">
        <section className="system-page__stage" aria-labelledby="scene-title">
          <h2 id="scene-title" className="system-page__title">
            {scene.title}
          </h2>
          <Court scene={scene} timeline={timeline} />
          <PlaybackControls timeline={timeline} />
          <ScenePager prevPath={prevPath} nextPath={nextPath} />
        </section>

        <div className="system-page__sidebar">
          <SceneNavigator system={system} activeSceneId={scene.id} />
          <RoleLegend roles={rolesIn(scene)} />
        </div>
      </main>
    </>
  );
};
