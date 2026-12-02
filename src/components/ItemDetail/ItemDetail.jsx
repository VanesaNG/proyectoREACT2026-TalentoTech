import { Item } from "../Item/Item";

export const ItemDetail = ({ item }) => {
  return (
    <div>
      <Item {...item}>
        <button>Agregar al carrito</button>
      </Item>
    </div>
  );
};
