/*
//props drilling을 하는 코드
import type { DrillingProps } from "./types";
function Child2({ count, setCount }: DrillingProps) {
  return (
    <div>
      <h2>Child2</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Child2;
*/

import { useContext } from "react";
import { CountContext } from "./contexts/CountContext";
import type { CountProps } from "./types";

//useContext를 사용해서 상위에 존재하는 Context를 선택해서 거기에 있는 props를 가져올 수 있음.
function Child2() {
  const { count, setCount }: CountProps = useContext(
    CountContext
  ) as CountProps;

  return (
    <div>
      <h2>Child2</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Child2;
