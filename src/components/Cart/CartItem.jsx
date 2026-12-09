import { Item } from "../Item/Item";
import { useCart } from "../../context/CartContext";

export const CartItem = ({ item }) => {
  const { removeItem } = useCart();

  return (
    <Item {...item}>
      <button onClick={() => removeItem(item.id)}>Eliminar producto</button>
    </Item>
  );
};
