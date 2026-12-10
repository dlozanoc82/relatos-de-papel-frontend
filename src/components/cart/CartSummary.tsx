import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { formatCurrency } from "../../utils/currency";

interface CartSummaryProps {
  subtotal: number;
  onCheckout: () => void;
}

export const CartSummary = ({ subtotal, onCheckout }: CartSummaryProps) => (
  <footer className="cart-summary">
    <div className="cart-summary-total">
      <span className="cart-summary-label">Subtotal</span>

      <span className="cart-summary-price">{formatCurrency(subtotal)}</span>
    </div>

    <Button
      variant="primary"
      size="lg"
      fullWidth
      rightIcon={<ArrowRight size={18} />}
      onClick={onCheckout}
    >
      Continuar compra
    </Button>
  </footer>
);
