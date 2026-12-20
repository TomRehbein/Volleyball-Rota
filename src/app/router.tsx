import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "./RootLayout";
import { DEFAULT_PATH } from "./paths";
import { SystemRoute } from "../pages/SystemPage/SystemRoute";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to={DEFAULT_PATH} replace /> },
      { path: ":systemId/:variant/:secondVariant/:sceneId", element: <SystemRoute /> },
      { path: ":systemId/:variant/:sceneId", element: <SystemRoute /> },
      { path: ":systemId/:sceneId?", element: <SystemRoute /> },
      { path: "*", element: <Navigate to={DEFAULT_PATH} replace /> },
    ],
  },
]);
