import { ShoppingBag, UserRound } from "lucide-react";
import { Link } from "react-router";
import { ThemeToggle } from "../../ui/ThemeToggle";
import { IconButton } from "../../ui/IconButton";
import { useCart } from "../../../hooks/useCart";

export const NavActions = () => {
  const { totalItems, isOpen, openCart } = useCart();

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

      <IconButton
        aria-label={`Abrir carrito, ${totalItems} productos`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={openCart}
      >
        <span className="navbar-cart-icon">
          <ShoppingBag size={24} aria-hidden="true" />

          <span className="navbar-cart-count">
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        </span>
      </IconButton>
    </div>
  );
};
