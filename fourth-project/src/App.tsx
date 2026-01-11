import "./App.css";
import InfoCard from "./InfoCard";
import ProductCard from "./ProductCard";
import CardLayout from "./CardLayout";
import type { InfoCardProps } from "./types";
import withConditionalCard from "./withConditionalCard";
import SimpleCard from "./SimpleCard";

const cardData1: InfoCardProps = {
  title: "리액트 프롭스",
  content: "프롭스는 한 컴포넌트로부터 다른 컴포넌트로 데이터를 전달한다.",
  author: "앨리스",
};

const cardData2: InfoCardProps = {
  title: "리액트 컴포지션",
  content: "리액트 컴포지션은 컴포넌트에게 재사용성을 부여해준다.",
  author: "찰리",
};

const cards = [cardData1, cardData2];

const product = {
  name: "Laptop",
  price: 123.4567,
};

const ConditionalSimpleCard = withConditionalCard(SimpleCard);
const ConditionalInfoCard = withConditionalCard(InfoCard);

function App() {
  return (
    <>
      <InfoCard
        title="Props in React"
        content="Props pass data from one component to another"
        author="Alice"
      ></InfoCard>
      <InfoCard
        title="React Composition"
        content="Composition makes your components more reusable"
        author="Charlie"
      ></InfoCard>
      <InfoCard />
      <InfoCard {...cardData1} />
      <InfoCard {...cardData2} />
      {cards.map((card, idx) => {
        return <InfoCard {...card} key={idx}></InfoCard>;
      })}
      <ProductCard
        name={product.name}
        price={product.price}
        formatPrice={(p) => `$${p.toFixed(2)}`}
      />
      <CardLayout title="About">
        <p>야후</p>
      </CardLayout>

      <CardLayout title="Details">
        <ul>
          <li>A</li>
          <li>B</li>
          <li>C</li>
        </ul>
      </CardLayout>

      <CardLayout title="Contact">
        <p>Email: e@e.com</p>
        <p>Phone: 1-1-1</p>
      </CardLayout>

      <ConditionalSimpleCard
        title="Active Card"
        content="This card is Active"
        disabled={false}
      />

      <ConditionalSimpleCard
        title="Disalbed Card"
        content="This card is disabled"
        disabled={true}
      />

      <ConditionalInfoCard
        title="아녕"
        content="하하"
        author="이승헌"
        disabled={true}
      />

      <ConditionalInfoCard
        title="아녕"
        content="하하"
        author="아무개"
        disabled={false}
      />
    </>
  );
}

export default App;
