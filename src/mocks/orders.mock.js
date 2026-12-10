import { BOOKS_MOCK } from "./books.mock.js";

const createOrderItem = (bookId, quantity = 1) => {
  const book = BOOKS_MOCK.find((book) => book.id === bookId);

  if (!book) {
    throw new Error(`Libro no encontrado: ${bookId}`);
  }

  return {
    bookId: book.id,
    quantity: book.format === "digital" ? 1 : quantity,
    unitPrice: book.price,
  };
};

const createOrder = (id, userId, status, createdAt, items) => ({
  id,
  userId,
  orderNumber: `RDP-${String(id).padStart(6, "0")}`,
  items,
  total: items.reduce(
    (total, item) => total + item.quantity * item.unitPrice,
    0,
  ),
  status,
  createdAt,
  updatedAt: createdAt,
});

/** @type {import("../types/order").Order[]} */
export const ORDERS_MOCK = [
  // Usuario 2: 2 pedidos
  createOrder(1, 2, "delivered", "2026-04-05T10:00:00Z", [
    createOrderItem(12),
    createOrderItem(25, 2),
  ]),
  createOrder(2, 2, "paid", "2026-12-05T14:30:00Z", [createOrderItem(48)]),

  // Usuario 3: 5 pedidos
  createOrder(3, 3, "delivered", "2026-04-10T09:00:00Z", [
    createOrderItem(32),
    createOrderItem(56),
  ]),
  createOrder(4, 3, "delivered", "2026-05-18T11:30:00Z", [
    createOrderItem(78, 2),
  ]),
  createOrder(5, 3, "delivered", "2026-07-22T15:00:00Z", [
    createOrderItem(103),
    createOrderItem(115),
  ]),
  createOrder(6, 3, "cancelled", "2026-09-15T12:00:00Z", [
    createOrderItem(132),
  ]),
  createOrder(7, 3, "paid", "2026-12-06T16:00:00Z", [
    createOrderItem(150),
    createOrderItem(167),
  ]),

  // Usuario 4: 8 pedidos
  createOrder(8, 4, "delivered", "2026-03-10T10:00:00Z", [createOrderItem(18)]),
  createOrder(9, 4, "delivered", "2026-04-15T11:00:00Z", [
    createOrderItem(42),
    createOrderItem(63),
  ]),
  createOrder(10, 4, "delivered", "2026-05-20T12:00:00Z", [
    createOrderItem(87, 2),
  ]),
  createOrder(11, 4, "cancelled", "2026-06-25T13:00:00Z", [
    createOrderItem(124),
  ]),
  createOrder(12, 4, "delivered", "2026-07-30T14:00:00Z", [
    createOrderItem(175),
    createOrderItem(193),
  ]),
  createOrder(13, 4, "delivered", "2026-09-12T15:00:00Z", [
    createOrderItem(215),
  ]),
  createOrder(14, 4, "processing", "2026-12-03T16:00:00Z", [
    createOrderItem(245),
    createOrderItem(268),
  ]),
  createOrder(15, 4, "paid", "2026-12-07T17:00:00Z", [createOrderItem(290)]),

  // Usuario 5: 10 pedidos
  createOrder(16, 5, "delivered", "2026-03-15T09:00:00Z", [
    createOrderItem(35),
    createOrderItem(72),
  ]),
  createOrder(17, 5, "delivered", "2026-04-18T10:00:00Z", [
    createOrderItem(110),
  ]),
  createOrder(18, 5, "delivered", "2026-05-21T11:00:00Z", [
    createOrderItem(156),
    createOrderItem(182, 2),
  ]),
  createOrder(19, 5, "cancelled", "2026-06-24T12:00:00Z", [
    createOrderItem(205),
  ]),
  createOrder(20, 5, "delivered", "2026-07-27T13:00:00Z", [
    createOrderItem(230),
    createOrderItem(254),
  ]),
  createOrder(21, 5, "delivered", "2026-08-30T14:00:00Z", [
    createOrderItem(278),
  ]),
  createOrder(22, 5, "delivered", "2026-09-15T15:00:00Z", [
    createOrderItem(310),
    createOrderItem(345),
  ]),
  createOrder(23, 5, "delivered", "2026-10-20T16:00:00Z", [
    createOrderItem(380),
  ]),
  createOrder(24, 5, "processing", "2026-12-04T17:00:00Z", [
    createOrderItem(420),
    createOrderItem(450),
  ]),
  createOrder(25, 5, "paid", "2026-12-08T18:00:00Z", [
    createOrderItem(480),
    createOrderItem(500),
  ]),
];
