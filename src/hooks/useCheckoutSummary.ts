import { useCart } from "./useCart";

export const useCheckoutSummary = () => {
  const { cartDetails, subtotal } = useCart();

  const physicalItems = cartDetails.filter(
    ({ book }) => book.format === "physical",
  );

  const digitalItems = cartDetails.filter(
    ({ book }) => book.format === "digital",
  );

  const physicalQuantity = physicalItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const digitalQuantity = digitalItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const physicalTotal = physicalItems.reduce(
    (total, item) => total + item.total,
    0,
  );

  const digitalTotal = digitalItems.reduce(
    (total, item) => total + item.total,
    0,
  );

  return {
    physicalQuantity,
    digitalQuantity,
    physicalTotal,
    digitalTotal,
    subtotal,
    isEmpty: cartDetails.length === 0,
  };
};
