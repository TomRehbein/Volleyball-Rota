import type { Role } from "../../model/types";
import { ROLES } from "../../model/roles";
import "./RoleLegend.css";

interface RoleLegendProps {
  roles: readonly Role[];
  focusRole?: Role;
  onFocusRole: (role: Role | undefined) => void;
}

export const RoleLegend = ({ roles, focusRole, onFocusRole }: RoleLegendProps) => (
  <div className="role-legend">
    <ul className="role-legend__list" aria-label="Rolle hervorheben">
      {roles.map((role) => {
        const pressed = role === focusRole;
        return (
          <li key={role}>
            <button
              type="button"
              className="role-legend__item"
              aria-pressed={pressed}
              onClick={() => onFocusRole(pressed ? undefined : role)}
            >
              <span className="role-legend__dot" style={{ background: ROLES[role].color, color: ROLES[role].textColor }} aria-hidden="true">
                {ROLES[role].label}
              </span>
              {ROLES[role].name}
            </button>
          </li>
        );
      })}
    </ul>
    <p className="role-legend__hint">
      {focusRole ? "Nochmal antippen, um alle zu zeigen." : "Rolle antippen, um sie hervorzuheben."}
    </p>
  </div>
);
