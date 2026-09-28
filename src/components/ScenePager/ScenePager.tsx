import { Link } from "react-router";
import "./ScenePager.css";

interface ScenePagerProps {
  prevPath?: string;
  nextPath?: string;
}

const PagerLink = ({ to, children }: { to?: string; children: string }) =>
  to ? (
    <Link to={to} className="scene-pager__link">
      {children}
    </Link>
  ) : (
    <span className="scene-pager__link scene-pager__link--disabled" aria-disabled="true">
      {children}
    </span>
  );

export const ScenePager = ({ prevPath, nextPath }: ScenePagerProps) => (
  <nav className="scene-pager" aria-label="Vorherige oder nächste Szene">
    <PagerLink to={prevPath}>← Vorherige</PagerLink>
    <PagerLink to={nextPath}>Nächste →</PagerLink>
  </nav>
);
