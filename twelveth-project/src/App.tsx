/*
//Before

import "./App.css";
import { useState } from "react";

function App() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const heavyCalculation = (num: number) => {
    console.log("Calculating...");
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += num;
    }
    return result;
  };

  //리렌더링에 의해 heavyCaculation이 count1의 변경에도 실행됨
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
import "./App.css";
import { useState, useMemo } from "react";

function App() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const heavyCalculation = (num: number) => {
    console.log("Calculating...");
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += num;
    }
    return result;
  };

  const calculatedValue = useMemo(() => heavyCalculation(count2), [count2]);
  //useMoemo로 heavyCaculation을 매핑
  //[]에 든 값(두 번째 배열 인자에 든 값)이 바뀔 때만 래핑한 함수를 재실행

  //리액트 컴파일러가 자잘한 연산까지는 알아서 처리해주지만,
  //이런 무거운 연산은 useMemo를 쓸 필요가 있음.

  return (
    <>
      <p>Counter 1: {count1}</p>
      <button onClick={() => setCount1(count1 + 1)}>+</button>
      <button onClick={() => setCount1(count1 - 1)}>-</button>
      <p>Counter 2: {calculatedValue}</p>
      <button onClick={() => setCount2(count2 + 1)}>+</button>
      <button onClick={() => setCount2(count2 - 1)}>-</button>
    </>
  );
}

export default App;
*/

/*
import "./App.css";
import { useState } from "react";
import Child from "./child";

function App() {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(true);

  //React.memo를 쓰는 경우 count의 변경에 의해 부모가 리렌더링이 되어도 자식에게 props로 내려준 active는 리렌더링 후에도 같음 => 렌더링되지 않음.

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

/*
import "./App.css";
import { useState } from "react";
import Child from "./child";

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
*/

import "./App.css";
import { useState, useCallback } from "react";
import Child from "./child";

function App() {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(true);

  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  //useCallback은 리렌더링 간에 함수 정의를 캐싱
  //리렌더링 후에는 props로 넘겨주는 함수는 달라지는 게 일반적이다.
  //하지만 useCallback의 2번째 배열 인자를 비워두면 최초 마운트 시에만 해당 함수를 만들어 반환하게 된다. 즉, 캐싱(싱글톤?)
  //2번째 배열 인자에 뭔가 값을 주면 해당 값들이 변할 때 새로 함수를 만들게 될 것이다.
  //다만, 이것도 react Complier가 대신 해줄 수도 있는 영역이다.

  return (
    <>
      <h2>Parent</h2>
      <button onClick={() => setActive((a) => !a)}>Toggle Active</button>
      <p>Count: {count}</p>
      <Child active={active} onClick={handleClick} />
    </>
  );
}
export default App;
