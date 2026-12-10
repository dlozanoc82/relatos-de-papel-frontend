import { ShoppingBag } from "lucide-react";
import { ThemeToggle } from "../../ui/ThemeToggle";
import { IconButton } from "../../ui/IconButton";
import { useCart } from "../../../hooks/useCart";
import { AccountDropdown } from "./AccountDropdown";

export const NavActions = () => {
  const { totalItems, isOpen, openCart } = useCart();

  const cartCount = totalItems > 99 ? "99+" : totalItems;

  return (
    <div className="navbar-actions">
      <ThemeToggle />

      <AccountDropdown />

      <IconButton
        aria-label={`Abrir carrito, ${totalItems} productos`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={openCart}
      >
        <span className="navbar-cart-icon">
          <ShoppingBag size={24} aria-hidden="true" />
          <span className="navbar-cart-count">{cartCount}</span>
        </span>
      </IconButton>
    </div>
  );
};
