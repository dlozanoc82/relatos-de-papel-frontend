import { useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, BookOpen, Check, Sparkle, X } from "lucide-react";
import type { Order } from "../../types/order";
import { formatCurrency } from "../../utils/currency";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";

interface OrderConfirmationDialogProps {
  order: Order;
}

export const OrderConfirmationDialog = ({
  order,
}: OrderConfirmationDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const continueShopping = () => navigate("/books", { replace: true });

  return (
    <dialog
      ref={dialogRef}
      className="order-confirmation"
      aria-labelledby="confirmation-title"
      aria-describedby="confirmation-details confirmation-note"
      onCancel={continueShopping}
    >
      <div className="order-confirmation-icon" aria-hidden="true">
        <BookOpen size={40} strokeWidth={1.7} />
        <span>
          <Check size={18} strokeWidth={3} />
        </span>
        <Sparkle className="order-confirmation-sparkle" size={18} />
        <Sparkle className="order-confirmation-sparkle" size={12} />
      </div>

      <h2 id="confirmation-title">¡Pedido confirmado!</h2>
      <p>Gracias por comprar en Relatos de Papel.</p>

      <dl id="confirmation-details" className="order-confirmation-details">
        <div>
          <dt>Número de pedido</dt>
          <dd>{order.orderNumber}</dd>
        </div>
        <div>
          <dt>Total pagado</dt>
          <dd>{formatCurrency(order.total)} COP</dd>
        </div>
      </dl>
      <p id="confirmation-note">Pago simulado. No se realizó ningún cobro real.</p>

      <Button
        fullWidth
        rightIcon={<ArrowRight />}
        onClick={() => navigate(`/profile/orders/${order.id}`, { replace: true })}
      >
        Ver mi pedido
      </Button>
      <Button variant="ghost" fullWidth onClick={continueShopping}>
        Seguir comprando
      </Button>
      <IconButton
        aria-label="Cerrar y volver al catálogo"
        onClick={continueShopping}
      >
        <X size={20} />
      </IconButton>
    </dialog>
  );
};
