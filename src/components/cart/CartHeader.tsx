import { X } from "lucide-react";
import { IconButton } from "../ui/IconButton";

interface CartHeaderProps {
  totalItems: number;
  onClose: () => void;
}

// Encabezado del carrito
export const CartHeader = ({ totalItems, onClose }: CartHeaderProps) => (
  <header className="cart-header">
    <h2 id="cart-title" className="cart-title">
      Mi carrito ({totalItems})
    </h2>

    <IconButton aria-label="Cerrar carrito" onClick={onClose}>
      <X size={24} />
    </IconButton>
  </header>
);
