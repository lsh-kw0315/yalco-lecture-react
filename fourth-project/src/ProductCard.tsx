import styles from "./Card.module.css";
import type { ProductCardProps } from "./types";

const ProductCard = ({ name, price, formatPrice }: ProductCardProps) => {
  const displayedPrice = formatPrice(price ? price : 0);

  return (
    <div className={styles.card}>
      <h2>{name}</h2>
      <p>Price: {displayedPrice}</p>
    </div>
  );
};

export default ProductCard;
