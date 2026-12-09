import { Link, useLocation } from "react-router";
import { NAVIGATION_LINKS } from "../../../constants/navigation";

export function NavLinks() {
  const { pathname, search } = useLocation();
  const section = new URLSearchParams(search).get("section");

  function isActive(path: string) {
    const [targetPath, targetSearch] = path.split("?");
    const targetSection = new URLSearchParams(targetSearch).get("section");

    return pathname === targetPath && section === targetSection;
  }

  return (
    <nav className="navbar-links" aria-label="Navegación principal">
      {NAVIGATION_LINKS.map(({ label, path }) => {
        const active = isActive(path);

        return (
          <Link
            key={path}
            to={path}
            className={`navbar-link${active ? " active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
