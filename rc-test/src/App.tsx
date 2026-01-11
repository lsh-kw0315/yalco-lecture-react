/*
import "./App.css";
import { useState } from "react";

const heavyCalculation = (num: number) => {
  console.log("Calculating...");
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += num;
  }
  return result;
};
//State 값과 관련이 없는 함수임을 보여주면(즉, 컴포넌트 외부에 정적으로 선언하면) 컴파일러는 이런 것도 알아서 최적화해줌.

function App() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  //const calculatedValue = useMemo(() => heavyCalculation(count2), [count2]);

  return (
    <>
      <p>Counter 1: {count1}</p>
      <button onClick={() => setCount1(count1 + 1)}>+</button>
      <button onClick={() => setCount1(count1 - 1)}>-</button>
      <p>Counter 2: {heavyCalculation(count2)}</p>
      <button onClick={() => setCount2(count2 + 1)}>+</button>
      <button onClick={() => setCount2(count2 - 1)}>-</button>
    </>
  );
}

export default App;
*/

/*

//리액트 컴파일러가 있으면 React.memo를 쓰지 않아도 props에 영향을 주지 않는 부모의 리렌더링에 영향을 받지 않게 된다.
import "./App.css";
import { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(true);

  return (
    <>
      <h2>Parent</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setActive((a) => !a)}>Change Name</button>
      <p>Count: {count}</p>
      <Child active={active} />
    </>
  );
}

export default App;
*/

//리액트 컴파일러가 있으면 부모가 useCallback을 써서 props에 함수를 전달하지 않아도 알아서 변하지 않는 함수 객체를 만들어서 props로 내린다.
import "./App.css";
import { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(true);

  return (
    <>
      <h2>Parent</h2>
      <button onClick={() => setActive((a) => !a)}>Toggle Active</button>
      <p>Count: {count}</p>
      <Child active={active} onClick={() => setCount((c) => c + 1)} />
    </>
  );
}

export default App;
