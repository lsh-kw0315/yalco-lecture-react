import type { SimpleCardProps } from "./types";

function SimpleCard({ title, content }: SimpleCardProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{content}</p>
    </div>
  );
}

export default SimpleCard;
