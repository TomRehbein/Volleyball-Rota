import type { Role } from "../../model/types";
import { ROLES } from "../../model/roles";
import "./RoleLegend.css";

interface RoleLegendProps {
  roles: readonly Role[];
}

export const RoleLegend = ({ roles }: RoleLegendProps) => (
  <ul className="role-legend" aria-label="Rollen">
    {roles.map((role) => (
      <li key={role} className="role-legend__item">
        <span className="role-legend__dot" style={{ background: ROLES[role].color }} aria-hidden="true">
          {ROLES[role].label}
        </span>
        {ROLES[role].name}
      </li>
    ))}
  </ul>
);
