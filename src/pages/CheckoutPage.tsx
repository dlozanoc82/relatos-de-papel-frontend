import { useState } from "react";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { CheckoutProducts } from "../components/checkout/CheckoutProducts";
import { CheckoutSummary } from "../components/checkout/CheckoutSummary";
import { CheckoutEmptyState } from "../components/checkout/CheckoutEmptyState";
import { OrderConfirmationDialog } from "../components/checkout/OrderConfirmationDialog";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { createOrder } from "../services/orderService";
import type { Order } from "../types/order";

export const CheckoutPage = () => {
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [paymentFailed, setPaymentFailed] = useState(false);
  const { user } = useAuth();
  const { cartDetails, clearCart } = useCart();

  const isEmpty = cartDetails.length === 0;

  const breadcrumbItems = [
    { label: "Inicio", path: "/" },
    { label: "Finalizar compra" },
  ];

  const handlePayment = () => {
    if (!user || isEmpty || confirmedOrder) return;

    try {
      setConfirmedOrder(createOrder(user.id, cartDetails));
      clearCart();
    } catch (error) {
      console.error("Error al registrar el pedido:", error);
      setPaymentFailed(true);
    }
  };

  return (
    <div className="checkout-page">
      <Container>
        <Breadcrumb items={breadcrumbItems} />

        <header className="checkout-header">
          <h1>Finalizar compra</h1>
        </header>

        {confirmedOrder ? (
          <OrderConfirmationDialog order={confirmedOrder} />
        ) : isEmpty ? (
          <CheckoutEmptyState />
        ) : (
          <div className="checkout-layout">
            <CheckoutProducts items={cartDetails} />

            <CheckoutSummary
              onPayment={handlePayment}
              paymentFailed={paymentFailed}
            />
          </div>
        )}
      </Container>
    </div>
  );
};
