import type { ComponentType } from "react";
import styles from "./Card.module.css";
import type { ConditionalCardType } from "./types";

function withConditionalCard<P extends object>(WrappedComp: ComponentType<P>) {
  return function ConditionalCard({
    disabled,
    ...props
  }: ConditionalCardType & P) {
    const cardStyle = {
      opacity: disabled ? 0.5 : 1,
    };

    return (
      <div className={styles.card} style={cardStyle}>
        <WrappedComp {...(props as P)} />
      </div>
    );
  };
}

export default withConditionalCard;
