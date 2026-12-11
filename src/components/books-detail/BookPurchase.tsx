import { ShoppingBag, ShieldCheck } from "lucide-react";
import { Button } from "../ui/Button";
import { formatCurrency } from "../../utils/currency";

interface BookPurchaseProps {
  price: number;
  onAddToCart: () => void;
}

export const BookPurchase = ({ price, onAddToCart }: BookPurchaseProps) => (
  <aside className="book-purchase">
    <div className="book-purchase-pricing">
      <span className="book-purchase-label">Precio</span>
      <p className="book-purchase-amount">
        <span className="book-purchase-price">{formatCurrency(price)}</span>
        <span className="book-purchase-currency">COP</span>
      </p>
    </div>

    <Button
      variant="primary"
      size="lg"
      fullWidth
      leftIcon={<ShoppingBag size={20} />}
      onClick={onAddToCart}
    >
      Añadir al carrito
    </Button>

    <div className="book-purchase-security">
      <ShieldCheck size={18} aria-hidden="true" />
      <span>Compra segura</span>
    </div>
  </aside>
);
