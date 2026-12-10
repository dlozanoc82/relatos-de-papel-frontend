import { PackageSearch } from "lucide-react";
import { Link } from "react-router";

export const OrderNotFound = () => {
  return (
    <section className="order-not-found">
      <div className="order-not-found-icon">
        <PackageSearch size={40} />
      </div>

      <h1>Pedido no encontrado</h1>
      <p>No hemos encontrado el pedido que deseas consultar.</p>

      <Link
        to="/profile?tab=orders"
        className="ui-button"
        data-variant="primary"
        data-size="md"
      >
        Volver a mis pedidos
      </Link>
    </section>
  );
};
