import { ShoppingBag, UserRound } from 'lucide-react';
import { Link } from 'react-router';
import { IconButton } from '../../ui/IconButton';
import { ThemeToggle } from '../../ui/ThemeToggle';

export function NavActions() {
    return (
        <div className="navbar-actions">
            <ThemeToggle />

            <IconButton aria-label="Abrir carrito">
                <ShoppingBag size={20} />
            </IconButton>

            <Link to="/login" className="navbar-login" aria-label="Iniciar sesión">
                <UserRound size={20} />
                <span>Iniciar sesión</span>
            </Link>
        </div>
    );
}