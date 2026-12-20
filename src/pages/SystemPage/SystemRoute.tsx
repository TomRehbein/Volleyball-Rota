import { Navigate, useParams, useSearchParams } from "react-router";
import { variantParams } from "../../systems/variants";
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
  if (scene) {
    const query = new URLSearchParams(params);
    for (const [key, value] of variantParams(system)) query.set(key, value);
    if (systemId !== system.id || query.toString() !== params.toString()) {
      return <Navigate to={{ pathname: `/${system.id}/${scene.id}`, search: query.toString() }} replace />;
    }
    return <SystemPage system={system} scene={scene} />;
  }

  const first = system.scenes[0];
  if (!first) return <p className="app__empty">Dieses System enthält noch keine Szenen.</p>;
  return <Navigate to={scenePath(system, first.id, role)} replace />;
};
