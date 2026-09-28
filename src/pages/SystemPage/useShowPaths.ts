import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "volleyball-rota:show-paths";

const load = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

/** Whether movement paths are drawn; off by default, remembered per device. */
export const useShowPaths = (): [boolean, () => void] => {
  const [showPaths, setShowPaths] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(showPaths));
    } catch {
      // Storage unavailable (e.g. disabled cookies): the toggle still works for this page view.
    }
  }, [showPaths]);

  const toggle = useCallback(() => setShowPaths((show) => !show), []);
  return [showPaths, toggle];
};
