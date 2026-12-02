export const Item = ({ name, description, price, image, children }) => {
  return (
    <article>
      <img src={image} />
      <h3>{name}</h3>
      <p>{description}</p>
      <p>{price}</p>
      {children}
    </article>
  );
};
