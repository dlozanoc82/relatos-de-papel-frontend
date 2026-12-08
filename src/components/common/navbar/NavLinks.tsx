import { NavLink } from 'react-router';
import { NAVIGATION_LINKS } from '../../../constants/navigation';

export function NavLinks() {
    return (
        <nav className="navbar-links" aria-label="Navegación principal">
            {NAVIGATION_LINKS.map(({ label, path }) => (
                <NavLink
                    key={path}
                    to={path}
                    className="navbar-link"
                    end={path === '/'}
                >
                    {label}
                </NavLink>
            ))}
        </nav>
    );
}