import { Navigate, useParams, useSearchParams } from "react-router";
import { getSystem } from "../../systems";
import { DEFAULT_PATH, scenePath, variantsFromParams } from "../../app/paths";
import { SystemPage } from "./SystemPage";
import { useFocusRole } from "./useFocusRole";

export const SystemRoute = () => {
  const { systemId = "", sceneId } = useParams();
  const [params] = useSearchParams();
  const [role] = useFocusRole();
  const system = getSystem(systemId, variantsFromParams(params));
  if (!system) return <Navigate to={DEFAULT_PATH} replace />;

  const scene = system.scenes.find((s) => s.id === sceneId);
  if (scene && systemId !== system.id) return <Navigate to={scenePath(system, scene.id, role)} replace />;
  if (scene) return <SystemPage system={system} scene={scene} />;

  const first = system.scenes[0];
  if (!first) return <p className="app__empty">Dieses System enthält noch keine Szenen.</p>;
  return <Navigate to={scenePath(system, first.id, role)} replace />;
};
