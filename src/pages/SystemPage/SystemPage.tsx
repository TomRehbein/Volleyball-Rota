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
import { useShowPaths } from "./useShowPaths";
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
  const [showPaths, toggleShowPaths] = useShowPaths();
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
            <Court scene={scene} timeline={timeline} focusRole={focusRole} showPaths={showPaths} />
          </div>
          <PlaybackControls timeline={timeline}>
            <button
              type="button"
              className="playback__button playback__toggle"
              onClick={toggleShowPaths}
              aria-pressed={showPaths}
              aria-label="Laufwege anzeigen"
              title="Laufwege anzeigen"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path
                  d="M4 19c5 0 4-7 8-7s3-7 8-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeDasharray="3 3.5"
                />
              </svg>
            </button>
          </PlaybackControls>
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
