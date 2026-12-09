import { ShoppingBag, UserRound } from "lucide-react";
import { Link } from "react-router";
import { ThemeToggle } from "../../ui/ThemeToggle";
import { IconButton } from "../../ui/IconButton";

export function NavActions() {
  return (
    <div className="navbar-actions">
      <ThemeToggle />

      <Link
        to="/login"
        className="ui-icon-button navbar-account"
        aria-label="Mi cuenta"
      >
        <UserRound size={24} aria-hidden="true" />
      </Link>

      <IconButton aria-label="Abrir carrito">
        <span className="navbar-cart-icon">
          <ShoppingBag size={24} aria-hidden="true" />
          <span className="navbar-cart-count">0</span>
        </span>
      </IconButton>
    </div>
  );
}
