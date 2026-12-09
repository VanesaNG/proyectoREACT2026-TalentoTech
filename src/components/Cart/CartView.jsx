import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";

export const CartView = () => {
  const { cart } = useCart();

  return (
    <section>
      <h1>Carrito</h1>
      {cart.length ? (
        <>
          <CartList />
          <CartSummary />
        </>
      ) : (
        <>
          <p>Carrito vacío</p>
          <Link to={"/"}>Volver</Link>
        </>
      )}
    </section>
  );
};
