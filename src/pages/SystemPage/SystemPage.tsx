import { useMemo, useRef } from "react";
import { useNavigate } from "react-router";
import type { Chapter, GameSystem, Role, Scene } from "../../model/types";
import { contactLabel } from "../../model/actions";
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
import { SceneCaption } from "../../components/SceneCaption/SceneCaption";
import { RoleLegend } from "../../components/RoleLegend/RoleLegend";
import { TRAIL_MS } from "../../components/Court/Trails";
import { useSceneKeyboard } from "./useSceneKeyboard";
import { useDocumentTitle } from "./useDocumentTitle";
import { useFocusRole } from "./useFocusRole";
import { useSwipe } from "./useSwipe";
import { useViewOptions } from "./useViewOptions";
import { ViewToggles } from "../../components/ViewToggles/ViewToggles";
import { VariantPicker } from "../../components/VariantPicker/VariantPicker";
import { VARIANT_AXES, variantText } from "../../systems/variants";
import { SceneTools } from "./SceneTools";
import "./SystemPage.css";

interface SystemPageProps {
  system: GameSystem;
  scene: Scene;
}

const ROLE_ORDER = Object.keys(ROLES) as Role[];

const rolesIn = (scene: Scene): Role[] =>
  ROLE_ORDER.filter((role) => scene.players.some((player) => player.role === role));

/** Ball touches worth pausing at (everything but the ball landing). */
const keyContacts = (scene: Scene): Chapter[] =>
  (scene.contacts ?? []).filter((c) => c.action !== "land").map((c) => ({ at: c.at, label: contactLabel(c) }));

/** Ticks on the scrubber: chapters in long scenes, ball touches otherwise. */
const markersOf = (scene: Scene): readonly Chapter[] => scene.chapters ?? keyContacts(scene);

/** Explanations of the chosen variants, e.g. what "Kurze 6" means. */
const variantHints = ({ variants, selected }: GameSystem): string[] =>
  VARIANT_AXES.flatMap((axis) => {
    if (axis === "besetzung") return [];
    const option = variants?.[axis]?.find((o) => o.id === selected?.[axis]);
    if (!option) return [];
    const { label, hint } = variantText(option, selected);
    return [`${label}: ${hint}`];
  });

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
  const prevPath = prev && scenePath(system, prev.id, role);
  const nextPath = next && scenePath(system, next.id, role);

  const markers = useMemo(() => markersOf(scene), [scene]);
  const learnTimes = useMemo(() => (view.learn ? keyContacts(scene).map((c) => c.at) : undefined), [scene, view.learn]);
  const timeline = useTimeline(sceneDuration(scene) + TRAIL_MS, {
    autoplay: true,
    resetKey: scenePath(system, scene.id),
    stops: learnTimes,
    slowMotion: learnTimes,
  });
  useSceneKeyboard({ prevPath, nextPath, togglePlayback: timeline.toggle, step: timeline.step });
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
        <SceneTools key={scenePath(system, scene.id)} system={system} scene={scene} role={role} timeline={timeline} />
      </header>

      <main className="system-page">
        <section className="system-page__stage" aria-labelledby="scene-title">
          <VariantPicker system={system} scene={scene} role={role} />
          <h2 id="scene-title" className="system-page__title">
            {scene.title}
          </h2>
          <SceneCaption scene={scene} timeline={timeline} />
          <div ref={courtRef} className="system-page__court">
            <Court
              scene={scene}
              timeline={timeline}
              focusRole={focusRole}
              showPaths={view.paths}
              showZones={view.zones}
              showResponsibilities={view.responsibilities}
              showOverlap={view.overlap}
            />
          </div>
          <PlaybackControls timeline={timeline} markers={markers} />
          <ViewToggles
            isDefense={scene.phase === "defense"}
            options={view}
            onToggle={(option) => {
              if (option === "responsibilities" && !view.responsibilities) {
                const attack = scene.contacts?.find((c) => c.action === "attack" && c.player === undefined);
                if (attack) {
                  timeline.pause();
                  timeline.seek(attack.at);
                }
              }
              toggleView(option);
            }}
          />
          <SceneSwitcher system={system} scene={scene} role={role} />
          <ScenePager prevPath={prevPath} nextPath={nextPath} />
        </section>

        <div className="system-page__sidebar">
          <SceneNavigator system={system} activeSceneId={scene.id} role={role} />
          <RoleLegend roles={roles} focusRole={focusRole} onFocusRole={setRole} />
          <div className="system-page__description">
            <p>{system.description}</p>
            {variantHints(system).map((hint) => (
              <p key={hint}>{hint}</p>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};
