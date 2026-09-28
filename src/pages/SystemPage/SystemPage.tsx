import { useRef } from "react";
import { useNavigate } from "react-router";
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
import { SceneSwitcher } from "../../components/SceneSwitcher/SceneSwitcher";
import { ScenePager } from "../../components/ScenePager/ScenePager";
import { RoleLegend } from "../../components/RoleLegend/RoleLegend";
import { useSceneKeyboard } from "./useSceneKeyboard";
import { useDocumentTitle } from "./useDocumentTitle";
import { useFocusRole } from "./useFocusRole";
import { useSwipe } from "./useSwipe";
import { useViewOptions } from "./useViewOptions";
import { ViewToggles } from "../../components/ViewToggles/ViewToggles";
import "./SystemPage.css";

interface SystemPageProps {
  system: GameSystem;
  scene: Scene;
}

const ROLE_ORDER = Object.keys(ROLES) as Role[];

const rolesIn = (scene: Scene): Role[] =>
  ROLE_ORDER.filter((role) => scene.players.some((player) => player.role === role));

export const SystemPage = ({ system, scene }: SystemPageProps) => {
  const navigate = useNavigate();
  const courtRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useFocusRole();
  const [view, toggleView] = useViewOptions();
  const roles = rolesIn(scene);
  const focusRole = role && roles.includes(role) ? role : undefined;

  const index = system.scenes.indexOf(scene);
  const prev = system.scenes[index - 1];
  const next = system.scenes[index + 1];
  const prevPath = prev && scenePath(system.id, prev.id, role);
  const nextPath = next && scenePath(system.id, next.id, role);

  const timeline = useTimeline(sceneDuration(scene), { autoplay: true, resetKey: `${system.id}/${scene.id}` });
  useSceneKeyboard({ prevPath, nextPath, togglePlayback: timeline.toggle });
  useSwipe(courtRef, {
    onSwipeLeft: nextPath ? () => navigate(nextPath) : undefined,
    onSwipeRight: prevPath ? () => navigate(prevPath) : undefined,
  });
  useDocumentTitle(`${scene.title} · ${system.name} · Volleyball Rota`);

  return (
    <>
      <header className="app-header">
        <h1 className="app-header__title">Volleyball Rota</h1>
        <SystemSelect systems={SYSTEMS} current={system} sceneId={scene.id} role={role} />
      </header>

      <main className="system-page">
        <section className="system-page__stage" aria-labelledby="scene-title">
          <h2 id="scene-title" className="system-page__title">
            {scene.title}
          </h2>
          <div ref={courtRef} className="system-page__court">
            <Court
              scene={scene}
              timeline={timeline}
              focusRole={focusRole}
              showPaths={view.paths}
              showZones={view.zones}
              showOverlap={view.overlap}
            />
          </div>
          <PlaybackControls timeline={timeline} />
          <ViewToggles options={view} onToggle={toggleView} />
          <SceneSwitcher system={system} scene={scene} role={role} />
          <ScenePager prevPath={prevPath} nextPath={nextPath} />
        </section>

        <div className="system-page__sidebar">
          <SceneNavigator system={system} activeSceneId={scene.id} role={role} />
          <RoleLegend roles={roles} focusRole={focusRole} onFocusRole={setRole} />
          <p className="system-page__description">{system.description}</p>
        </div>
      </main>
    </>
  );
};
