import type { OrderItemDetail } from "../../types/order";
import { OrderProduct } from "./OrderProduct";

interface OrderProductsProps {
  items: OrderItemDetail[];
}

export const OrderProducts = ({ items }: OrderProductsProps) => {
  const titlesLabel = items.length === 1 ? "título" : "títulos";

  return (
    <section className="order-products">
      <header className="order-products-header">
        <h2>Libros adquiridos</h2>
        <span>
          {items.length} {titlesLabel}
        </span>
      </header>

      <ul className="order-products-list">
        {items.map((item) => (
          <OrderProduct key={item.bookId} item={item} />
        ))}
      </ul>
    </section>
  );
};
