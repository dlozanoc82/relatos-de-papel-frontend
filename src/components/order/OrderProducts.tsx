import { BookOpen } from "lucide-react";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import { formatCurrency } from "../../utils/currency";
import type { OrderItemDetail } from "../../types/order";

interface OrderProductsProps {
  items: OrderItemDetail[];
}

interface OrderProductProps {
  item: OrderItemDetail;
}

const OrderProduct = ({ item }: OrderProductProps) => {
  const { book, quantity, unitPrice, total } = item;

  const title = book?.title ?? "Libro no disponible";

  return (
    <li className="order-product">
      <div className="order-product-cover">
        {book && (
          <img
            src={book.cover}
            alt={`Portada de ${book.title}`}
            loading="lazy"
          />
        )}
        {!book && <BookOpen size={26} />}
      </div>

      <div className="order-product-information">
        <h3>{title}</h3>
        {book && (
          <>
            <p className="order-product-author">{book.author}</p>

            <span className="order-product-format">
              {BOOK_FORMAT_LABELS[book.format]}
              {" · "}
              {BOOK_EDITION_LABELS[book.edition]}
            </span>
          </>
        )}
      </div>

      <div className="order-product-pricing">
        <span className="order-product-total">{formatCurrency(total)}</span>
        <span className="order-product-quantity">
          {quantity} × {formatCurrency(unitPrice)}
        </span>
      </div>
    </li>
  );
};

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
