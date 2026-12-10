import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { ORDER_STATUS_LABELS } from "../../constants/orders";
import { formatDate } from "../../utils/date";
import type { Order } from "../../types/order";

interface OrderHeaderProps {
  order: Order;
}

export const OrderHeader = ({ order }: OrderHeaderProps) => {
  const totalItems = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const unitsLabel = totalItems === 1 ? "unidad" : "unidades";

  return (
    <header className="order-detail-header">
      <Link to="/profile?tab=orders" className="order-back-link">
        <ArrowLeft size={18} />
        Volver a mis pedidos
      </Link>

      <h1>Pedido {order.orderNumber}</h1>

      <dl className="order-information">
        <div className="order-information-date">
          <div className="order-information-icon">
            <CalendarDays size={22} />
          </div>

          <div className="order-information-field">
            <dt>Fecha del pedido</dt>
            <dd>{formatDate(order.createdAt)}</dd>
          </div>
        </div>

        <div className="order-information-field">
          <dt>Cantidad</dt>
          <dd>
            {totalItems} {unitsLabel}
          </dd>
        </div>

        <div className="order-information-field">
          <dt>Estado del pedido</dt>

          <dd>
            <span className="order-status" data-status={order.status}>
              {ORDER_STATUS_LABELS[order.status]}
            </span>
          </dd>
        </div>
      </dl>
    </header>
  );
};
