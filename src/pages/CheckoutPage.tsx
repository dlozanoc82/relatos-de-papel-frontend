import { useNavigate } from "react-router";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { CheckoutProducts } from "../components/checkout/CheckoutProducts";
import { CheckoutSummary } from "../components/checkout/CheckoutSummary";
import { CheckoutEmptyState } from "../components/checkout/CheckoutEmptyState";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { createOrder } from "../services/orderService";

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartDetails, clearCart } = useCart();

  const isEmpty = cartDetails.length === 0;

  const breadcrumbItems = [
    { label: "Inicio", path: "/" },
    { label: "Finalizar compra" },
  ];

  const handlePayment = () => {
    if (!user || isEmpty) return;

    try {
      const order = createOrder(user.id, cartDetails);

      window.alert(
        `¡Tu pedido se ha realizado correctamente!\n\n` +
          `Número de pedido: ${order.orderNumber}`,
      );

      clearCart();

      navigate("/books", { replace: true });
    } catch (error) {
      console.error("Error al registrar el pedido:", error);

      window.alert("No se pudo registrar el pedido. Inténtalo nuevamente.");
    }
  };

  return (
    <div className="checkout-page">
      <Container>
        <Breadcrumb items={breadcrumbItems} />

        <header className="checkout-header">
          <h1>Finalizar compra</h1>
        </header>

        {isEmpty && <CheckoutEmptyState />}

        {!isEmpty && (
          <div className="checkout-layout">
            <CheckoutProducts items={cartDetails} />

            <CheckoutSummary onPayment={handlePayment} />
          </div>
        )}
      </Container>
    </div>
  );
};
