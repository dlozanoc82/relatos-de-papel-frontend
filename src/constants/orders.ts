import type { OrderStatus } from "../types/order";

export const MAX_RECENT_ORDERS = 5;

export const ORDERS_STORAGE_KEY = "relatos-de-papel-orders";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  paid: "Pagado",
  processing: "En preparación",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
};
