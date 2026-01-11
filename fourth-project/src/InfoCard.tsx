import styles from "./Card.module.css";
import type { InfoCardProps } from "./types";

const InfoCard = ({
  title = "none",
  content = "empty",
  author = "anonymous",
}: InfoCardProps) => {
  return (
    <div className={styles.card}>
      <h2>{title}</h2>
      <p>{content}</p>
      <p>Author: {author}</p>
    </div>
  );
};

export default InfoCard;
