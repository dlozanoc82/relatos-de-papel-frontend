import { useParams } from "react-router";
import { Container } from "../components/ui/Container";
import { Breadcrumb } from "../components/ui/BreadCrumb";
import { useAuth } from "../hooks/useAuth";
import {
  getOrderByIdAndUserId,
  getOrderItemDetails,
} from "../services/orderService";
import { OrderHeader } from "../components/order/OrderHeader";
import { OrderProducts } from "../components/order/OrderProducts";
import { OrderSummary } from "../components/order/OrderSummary";
import { OrderNotFound } from "../components/order/OrderNotFound";

export const OrderDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();

  if (!user) return null;
  const orderId = Number(id);
  const isValidId = Number.isSafeInteger(orderId) && orderId > 0;
  const order = isValidId ? getOrderByIdAndUserId(orderId, user.id) : undefined;

  if (!order) {
    return (
      <div className="order-detail-page">
        <Container>
          <OrderNotFound />
        </Container>
      </div>
    );
  }

  const orderItems = getOrderItemDetails(order);

  const breadcrumbItems = [
    { label: "Inicio", path: "/" },
    { label: "Mi cuenta", path: "/profile" },
    { label: "Pedidos", path: "/profile?tab=orders" },
    { label: `Pedido ${order.orderNumber}` },
  ];

  return (
    <div className="order-detail-page">
      <Container>
        <Breadcrumb items={breadcrumbItems} />
        <OrderHeader order={order} />
        <div className="order-detail-layout">
          <OrderProducts items={orderItems} />
          <OrderSummary items={orderItems} total={order.total} />
        </div>
      </Container>
    </div>
  );
};
