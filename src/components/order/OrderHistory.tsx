import type { Order } from "../../types/order";
import { OrderEmptyState } from "./OrderEmptyState";
import { OrderRow } from "./OrderRow";

interface OrderHistoryProps {
  orders: Order[];
}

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
