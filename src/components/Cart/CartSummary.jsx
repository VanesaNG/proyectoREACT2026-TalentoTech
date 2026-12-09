import { useCart } from "../../context/CartContext";

export const CartSummary = () => {
  const { getCartTotal, checkout } = useCart();
  const total = getCartTotal();

  return (
    <>
      <p>Total a pagar: ${total}</p>
      <button onClick={checkout}>Finalizar compra</button>
    </>
  );
};
