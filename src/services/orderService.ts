import { ORDERS_MOCK } from "../mocks/orders.mock.js";
import { MAX_RECENT_ORDERS, ORDERS_STORAGE_KEY } from "../constants/orders";
import type { Order, OrderItem, OrderItemDetail } from "../types/order";
import type { CartItemDetail } from "../types/cart";
import { getBookById } from "./bookService";

const getStoredOrders = (): Order[] => {
  const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);

  if (!storedOrders) return [];

  const orders: unknown = JSON.parse(storedOrders);

  if (!Array.isArray(orders)) {
    throw new Error("El almacenamiento de pedidos no es válido.");
  }

  return orders as Order[];
};

const saveOrders = (orders: Order[]): void => {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
};

const getAllOrders = (): Order[] => {
  return [...ORDERS_MOCK, ...getStoredOrders()];
};

export const createOrder = (
  userId: number,
  cartDetails: CartItemDetail[],
): Order => {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("El usuario no es válido.");
  }

  if (cartDetails.length === 0) {
    throw new Error("No se puede crear un pedido vacío.");
  }

  const storedOrders = getStoredOrders();
  const allOrders = [...ORDERS_MOCK, ...storedOrders];

  const nextId =
    allOrders.reduce((maxId, order) => Math.max(maxId, order.id), 0) + 1;

  const items: OrderItem[] = cartDetails.map(({ book, quantity }) => ({
    bookId: book.id,
    quantity,
    unitPrice: book.price,
  }));

  const total = items.reduce(
    (amount, item) => amount + item.quantity * item.unitPrice,
    0,
  );

  const currentDate = new Date().toISOString();

  const newOrder: Order = {
    id: nextId,
    userId,
    orderNumber: `RDP-${String(nextId).padStart(6, "0")}`,
    items,
    total,
    status: "paid",
    createdAt: currentDate,
    updatedAt: currentDate,
  };

  saveOrders([...storedOrders, newOrder]);

  return newOrder;
};

export const getRecentOrdersByUserId = (userId: number): Order[] => {
  return getAllOrders()
    .filter((order) => order.userId === userId)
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
  return getAllOrders().find(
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
