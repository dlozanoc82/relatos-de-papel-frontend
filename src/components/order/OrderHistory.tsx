import { PackageOpen, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { ORDER_STATUS_LABELS } from "../../constants/orders";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import type { Order } from "../../types/order";

interface OrderHistoryProps {
  orders: Order[];
}

interface OrderRowProps {
  order: Order;
}

const OrderEmptyState = () => {
  return (
    <div className="order-empty-state">
      <div className="order-empty-icon">
        <PackageOpen size={32} />
      </div>

      <h3>Aún no tienes pedidos</h3>

      <p>
        Cuando realices tu primera compra, podrás consultar los detalles de tu
        pedido aquí.
      </p>

      <Link
        to="/books"
        className="ui-button"
        data-variant="primary"
        data-size="md"
      >
        Explorar catálogo
      </Link>
    </div>
  );
};

const OrderRow = ({ order }: OrderRowProps) => {
  return (
    <tr className="order-row">
      <td className="order-number">{order.orderNumber}</td>

      <td className="order-date">{formatDate(order.createdAt)}</td>

      <td className="order-status-cell">
        <span className="order-status" data-status={order.status}>
          {ORDER_STATUS_LABELS[order.status]}
        </span>
      </td>

      <td className="order-total">{formatCurrency(order.total)}</td>

      <td className="order-action">
        <Link
          to={`/profile/orders/${order.id}`}
          className="order-detail-link"
          aria-label={`Ver detalle del pedido ${order.orderNumber}`}
        >
          Ver detalle
          <ChevronRight size={16} />
        </Link>
      </td>
    </tr>
  );
};

export const OrderHistory = ({ orders }: OrderHistoryProps) => {
  const hasOrders = orders.length > 0;

  return (
    <section className="order-history">
      {!hasOrders && <OrderEmptyState />}

      {hasOrders && (
        <table className="order-table">
          <thead>
            <tr>
              <th scope="col">Pedido</th>
              <th scope="col">Fecha</th>
              <th scope="col">Estado</th>
              <th scope="col">Total</th>
              <th scope="col">Detalle</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};
