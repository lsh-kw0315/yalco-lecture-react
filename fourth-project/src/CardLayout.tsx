import styles from "./Card.module.css";
import type { CardLayoutProps } from "./types";

const CardLayout = ({ title, children }: CardLayoutProps) => {
  return (
    <div className={styles.card}>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
};

export default CardLayout;
