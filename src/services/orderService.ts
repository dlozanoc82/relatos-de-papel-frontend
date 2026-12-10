import { ORDERS_MOCK } from "../mocks/orders.mock.js";
import { MAX_RECENT_ORDERS } from "../constants/orders";
import { getBookById } from "./bookService";
import type { Order, OrderItemDetail } from "../types/order";

export const getRecentOrdersByUserId = (userId: number): Order[] => {
  return ORDERS_MOCK.filter((order) => order.userId === userId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, MAX_RECENT_ORDERS);
};

export const getOrderByIdAndUserId = (
  orderId: number,
  userId: number,
): Order | undefined => {
  return ORDERS_MOCK.find(
    (order) => order.id === orderId && order.userId === userId,
  );
};

export const getOrderItemDetails = (order: Order): OrderItemDetail[] => {
  return order.items.map((item) => ({
    ...item,
    book: getBookById(item.bookId),
    total: item.quantity * item.unitPrice,
  }));
};
