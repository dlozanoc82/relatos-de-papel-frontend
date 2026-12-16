import { PackageOpen } from "lucide-react";
import { Link } from "react-router";

export const OrderEmptyState = () => {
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
