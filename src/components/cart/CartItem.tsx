import { Minus, Plus, Trash2 } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { useCart } from "../../hooks/useCart";
import type { CartItemDetail } from "../../types/cart";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import { MIN_CART_QUANTITY } from "../../constants/cart";
import { formatCurrency } from "../../utils/currency";

interface CartItemProps {
  item: CartItemDetail;
}

interface CartItemQuantityProps {
  quantity: number;
  isDigital: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
}

// Selector de cantidad
const CartItemQuantity = ({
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

// Producto del carrito
export const CartItem = ({ item }: CartItemProps) => {
  const { book, quantity, total } = item;

  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <article className="cart-item">
      <img
        src={book.cover}
        alt={`Portada ilustrativa de ${book.title}`}
        className="cart-item-cover"
        width={64}
        height={96}
      />

      <div className="cart-item-content">
        <div className="cart-item-header">
          <h3 className="cart-item-title">{book.title}</h3>

          <IconButton
            className="ui-icon-button cart-item-remove"
            aria-label={`Eliminar ${book.title} del carrito`}
            onClick={() => removeFromCart(book.id)}
          >
            <Trash2 size={17} />
          </IconButton>
        </div>

        <p className="cart-item-author">{book.author}</p>

        <p className="cart-item-format">
          {BOOK_FORMAT_LABELS[book.format]}
          {" · "}
          {BOOK_EDITION_LABELS[book.edition]}
        </p>

        <div className="cart-item-footer">
          <CartItemQuantity
            quantity={quantity}
            isDigital={book.format === "digital"}
            onIncrease={() => increaseQuantity(book.id)}
            onDecrease={() => decreaseQuantity(book.id)}
          />

          <span className="cart-item-price">{formatCurrency(total)}</span>
        </div>
      </div>
    </article>
  );
};
