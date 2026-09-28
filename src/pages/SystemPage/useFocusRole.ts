import { useCallback } from "react";
import { useSearchParams } from "react-router";
import type { Role } from "../../model/types";
import { ROLES } from "../../model/roles";
import { ROLE_PARAM } from "../../app/paths";

const isRole = (value: string | null): value is Role => value !== null && Object.hasOwn(ROLES, value);

/** Highlighted role, stored in the URL so it survives scene changes and can be shared. */
export const useFocusRole = (): [Role | undefined, (role: Role | undefined) => void] => {
  const [params, setParams] = useSearchParams();
  const value = params.get(ROLE_PARAM);

  const setRole = useCallback(
    (role: Role | undefined) =>
      setParams(role ? { [ROLE_PARAM]: role } : {}, { replace: true, preventScrollReset: true }),
    [setParams],
  );

  return [isRole(value) ? value : undefined, setRole];
};
