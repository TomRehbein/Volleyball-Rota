import { Navigate, useParams } from "react-router";
import { getSystem } from "../../systems";
import { DEFAULT_PATH, scenePath } from "../../app/paths";
import { SystemPage } from "./SystemPage";
import { useFocusRole } from "./useFocusRole";

export const SystemRoute = () => {
  const { systemId = "", sceneId } = useParams();
  const [role] = useFocusRole();
  const system = getSystem(systemId);
  if (!system) return <Navigate to={DEFAULT_PATH} replace />;

  const scene = system.scenes.find((s) => s.id === sceneId);
  if (scene) return <SystemPage system={system} scene={scene} />;

  const first = system.scenes[0];
  if (!first) return <p className="app__empty">Dieses System enthält noch keine Szenen.</p>;
  return <Navigate to={scenePath(system.id, first.id, role)} replace />;
};
