import { ReceiptText } from "lucide-react";
import { formatCurrency } from "../../utils/currency";
import type { OrderItemDetail } from "../../types/order";

interface OrderSummaryProps {
  items: OrderItemDetail[];
  total: number;
}

export const OrderSummary = ({ items, total }: OrderSummaryProps) => {
  const physicalItems = items.filter(({ book }) => book?.format === "physical");
  const digitalItems = items.filter(({ book }) => book?.format === "digital");

  const physicalQuantity = physicalItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const digitalQuantity = digitalItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const physicalTotal = physicalItems.reduce((sum, item) => sum + item.total, 0);
  const digitalTotal = digitalItems.reduce((sum, item) => sum + item.total, 0);

  const unavailableTotal = items
    .filter((item) => !item.book)
    .reduce((sum, item) => sum + item.total, 0);

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);

  return (
    <aside className="order-summary">
      <header className="order-summary-header">
        <ReceiptText size={22} />
        <h2>Resumen del pedido</h2>
      </header>

      <dl className="order-summary-values">
        {physicalQuantity > 0 && (
          <div className="order-summary-row">
            <dt>Libros físicos ({physicalQuantity})</dt>
            <dd>{formatCurrency(physicalTotal)}</dd>
          </div>
        )}

        {digitalQuantity > 0 && (
          <div className="order-summary-row">
            <dt>Libros digitales ({digitalQuantity})</dt>
            <dd>{formatCurrency(digitalTotal)}</dd>
          </div>
        )}

        {unavailableTotal > 0 && (
          <div className="order-summary-row">
            <dt>Otros libros</dt>
            <dd>{formatCurrency(unavailableTotal)}</dd>
          </div>
        )}

        <div className="order-summary-row">
          <dt>Subtotal</dt>
          <dd>{formatCurrency(subtotal)}</dd>
        </div>

        <div className="order-summary-total">
          <dt>Total del pedido</dt>

          <dd>
            <span>{formatCurrency(total)}</span>
            <small>COP</small>
          </dd>
        </div>
      </dl>
    </aside>
  );
};
