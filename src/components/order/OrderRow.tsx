import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { ORDER_STATUS_LABELS } from "../../constants/orders";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import type { Order } from "../../types/order";

interface OrderRowProps {
  order: Order;
}

export const OrderRow = ({ order }: OrderRowProps) => {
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
