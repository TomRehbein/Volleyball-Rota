import { Navigate, useLocation, useParams, useSearchParams } from "react-router";
import { DEFAULT_PATH, scenePath, systemFromPath } from "../../app/paths";
import { SystemPage } from "./SystemPage";
import { useFocusRole } from "./useFocusRole";

export const SystemRoute = () => {
  const { systemId = "", variant, sceneId } = useParams();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const [role] = useFocusRole();
  // A two-segment URL can be a variant shortcut or an older scene link.
  const system = systemFromPath(systemId, variant ?? sceneId, params);
  if (!system) return <Navigate to={DEFAULT_PATH} replace />;

  const scene = system.scenes.find((s) => s.id === sceneId) ?? system.scenes[0];
  if (!scene) return <p className="app__empty">Dieses System enthält noch keine Szenen.</p>;

  const target = scenePath(system, scene.id, role);
  if (pathname !== target.split("?")[0] || params.has("variante") || params.has("libero")) {
    return <Navigate to={target} replace />;
  }
  return <SystemPage system={system} scene={scene} />;
};
