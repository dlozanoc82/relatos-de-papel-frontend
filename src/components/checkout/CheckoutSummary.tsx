import { CreditCard, LockKeyhole, ReceiptText } from "lucide-react";
import { Button } from "../ui/Button";
import { useCheckoutSummary } from "../../hooks/useCheckoutSummary";
import { formatCurrency } from "../../utils/currency";

interface CheckoutSummaryProps {
  onPayment: () => void;
  paymentFailed: boolean;
}

export const CheckoutSummary = ({
  onPayment,
  paymentFailed,
}: CheckoutSummaryProps) => {
  const {
    physicalQuantity,
    digitalQuantity,
    physicalTotal,
    digitalTotal,
    subtotal,
    isEmpty,
  } = useCheckoutSummary();

  return (
    <aside className="checkout-summary">
      <header className="checkout-summary-header">
        <ReceiptText size={22} />
        <h2>Resumen de compra</h2>
      </header>

      <dl className="checkout-summary-values">
        {physicalQuantity > 0 && (
          <div className="checkout-summary-row">
            <dt>Libros físicos ({physicalQuantity})</dt>
            <dd>{formatCurrency(physicalTotal)}</dd>
          </div>
        )}

        {digitalQuantity > 0 && (
          <div className="checkout-summary-row">
            <dt>Libros digitales ({digitalQuantity})</dt>
            <dd>{formatCurrency(digitalTotal)}</dd>
          </div>
        )}

        <div className="checkout-summary-row">
          <dt>Subtotal</dt>
          <dd>{formatCurrency(subtotal)}</dd>
        </div>

        <div className="checkout-summary-total">
          <dt>Total a pagar</dt>

          <dd>
            <span>{formatCurrency(subtotal)}</span>
            <small>COP</small>
          </dd>
        </div>
      </dl>

      {paymentFailed && (
        <p className="checkout-payment-error" role="alert">
          No se pudo registrar el pedido. Tus libros siguen en el carrito.
          Inténtalo de nuevo.
        </p>
      )}

      <Button
        variant="primary"
        size="lg"
        fullWidth
        leftIcon={<CreditCard size={20} />}
        onClick={onPayment}
        disabled={isEmpty}
      >
        Realizar pago
      </Button>

      <div className="checkout-payment-note">
        <span>
          <LockKeyhole size={14} />
          Pago simulado
        </span>

        <p>No se realizará ningún cobro real.</p>
      </div>
    </aside>
  );
};
