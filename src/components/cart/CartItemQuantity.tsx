import { Minus, Plus } from "lucide-react";
import { MIN_CART_QUANTITY } from "../../constants/cart";

interface CartItemQuantityProps {
  quantity: number;
  isDigital: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
}

// Selector de cantidad
export const CartItemQuantity = ({
  quantity,
  isDigital,
  onIncrease,
  onDecrease,
}: CartItemQuantityProps) => (
  <div className="cart-item-quantity">
    <button
      type="button"
      className="cart-quantity-button"
      aria-label="Disminuir cantidad"
      disabled={quantity <= MIN_CART_QUANTITY || isDigital}
      onClick={onDecrease}
    >
      <Minus size={14} />
    </button>

    <span className="cart-quantity-value">{quantity}</span>

    <button
      type="button"
      className="cart-quantity-button"
      aria-label="Aumentar cantidad"
      disabled={isDigital}
      onClick={onIncrease}
    >
      <Plus size={14} />
    </button>
  </div>
);
