import { Navigate, useLocation, useParams, useSearchParams } from "react-router";
import { DEFAULT_PATH, scenePath, systemFromPath } from "../../app/paths";
import { VARIANT_AXES } from "../../systems/variants";
import { SystemPage } from "./SystemPage";
import { useFocusRole } from "./useFocusRole";

export const SystemRoute = () => {
  const { systemId = "", variant, secondVariant, sceneId } = useParams();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const [role] = useFocusRole();
  // On a shortcut the final segment is a variant instead of a scene.
  const system = systemFromPath(systemId, [variant, secondVariant, sceneId], params);
  if (!system) return <Navigate to={DEFAULT_PATH} replace />;

  const scene = system.scenes.find((s) => s.id === sceneId) ?? system.scenes[0];
  if (!scene) return <p className="app__empty">Dieses System enthält noch keine Szenen.</p>;

  const target = scenePath(system, scene.id, role);
  if (pathname !== target.split("?")[0] || VARIANT_AXES.some((axis) => params.has(axis))) {
    return <Navigate to={target} replace />;
  }
  return <SystemPage system={system} scene={scene} />;
};
