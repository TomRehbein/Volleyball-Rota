import { useCallback, useEffect, useState } from "react";

export interface ViewOptions {
  paths: boolean;
  zones: boolean;
  responsibilities: boolean;
  overlap: boolean;
  /** Learning mode: pause at every ball contact, slow motion around it. */
  learn: boolean;
}

export type ViewOption = keyof ViewOptions;

const STORAGE_KEY = "volleyball-rota:view";
/** Pre-1.0 key of the paths toggle, still honoured so the setting survives the update. */
const LEGACY_PATHS_KEY = "volleyball-rota:show-paths";
const DEFAULTS: ViewOptions = { paths: false, zones: false, responsibilities: false, overlap: false, learn: false };

const load = (): ViewOptions => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...DEFAULTS, ...(JSON.parse(stored) as Partial<ViewOptions>) };
    return { ...DEFAULTS, paths: localStorage.getItem(LEGACY_PATHS_KEY) === "true" };
  } catch {
    return DEFAULTS;
  }
};

/** View toggles, off by default and remembered per device. */
export const useViewOptions = (): [ViewOptions, (option: ViewOption) => void] => {
  const [options, setOptions] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
    } catch {
      // Storage unavailable (e.g. disabled cookies): the toggles still work for this page view.
    }
  }, [options]);

  const toggle = useCallback((option: ViewOption) => setOptions((current) => ({ ...current, [option]: !current[option] })), []);
  return [options, toggle];
};
