// import { useState, useRef } from "react";

// function Counter() {
//   const count1 = useRef(0);
//   const [count2, setCount2] = useState(0);

//useRef의 변경은 리렌더링을 일으키지 않음.

//   const incrementRef = () => {
//     count1.current += 1;
//     console.log("Ref Count:", count1.current);
//   };

//   return (
//     <>
//       <h2>Counter Counter</h2>
//       <p>Count 1: {count1.current}</p>
//       <p>Count 2: {count2}</p>
//       <button onClick={incrementRef}>useRef</button>
//       <button onClick={() => setCount2((c) => c + 1)}>useState</button>
//     </>
//   );
// }

// export default Counter;

//===============================
//의도가 명확히 드러나게 수정

// import { useState, useRef } from "react";

// function Counter() {
//   const [count1, setCount1] = useState(0);
//   const [count2, setCount2] = useState(0);
//   const refCount = useRef(0);

//   const incrementRef = () => {
//     refCount.current += 1;
//     console.log("Ref Count:", refCount.current);
//   };

//   const syncCounts = () => {
//     setCount1(refCount.current);
//     setCount2((prev) => prev + 1);
//   };

//   return (
//     <>
//       <h2>Counter Counter</h2>
//       <p>Count 1: {count1}</p>
//       <p>Count 2: {count2}</p>
//       <button onClick={incrementRef}>useRef</button>
//       <button onClick={syncCounts}>useState</button>
//     </>
//   );
// }

// export default Counter;

//===========================
//로컬 변수를 사용할 때 주의할 점

// import { useState } from "react";

// function Counter() {
//   const [count1, setCount1] = useState(0);
//   const [count2, setCount2] = useState(0);

//   let countVar = 0;
//재렌더링 될 때 마다 이 값으로 초기화됨.
//useRef를 쓰면 재렌더링되어도 값이 유지된다.

//   const incrementVar = () => {
//     countVar++;
//     console.log("Var Count:", countVar);
//   };

//   const syncCounts = () => {
//     setCount1(countVar);
//     setCount2((prev) => prev + 1);
//   };

//   return (
//     <>
//       <h2>Counter App</h2>
//       <p>Count 1: {count1}</p>
//       <p>Count 2: {count2}</p>
//       <button onClick={incrementVar}>local var</button>
//       <button onClick={syncCounts}>useState</button>
//     </>
//   );
// }

// export default Counter;

//=======================

// import { useState } from "react";

// let countVar = 0;
//밖에다 두면 컴포넌트가 하나일 때는 재렌더링 영향을 받지 않는다.
//하지만 이 컴포넌트가 둘 이상이면 한 종류의 컴포넌트는 위의 변수를 공유한다는 문제점이 있다.

// function Counter() {
//   const [count1, setCount1] = useState(0);
//   const [count2, setCount2] = useState(0);

//   const incrementVar = () => {
//     countVar++;
//     console.log("Var Count:", countVar);
//   };

//   const syncCounts = () => {
//     setCount1(countVar);
//     setCount2((prev) => prev + 1);
//   };

//   return (
//     <>
//       <h2>Counter App</h2>
//       <p>Count 1: {count1}</p>
//       <p>Count 2: {count2}</p>
//       <button onClick={incrementVar}>local var</button>
//       <button onClick={syncCounts}>useState</button>
//     </>
//   );
// }

// export default Counter;

//================================

//다시 원본으로 돌아옴
//useRef 변수는 컴포넌트 인스턴스마다 독립되고, 재렌더링에도 깨지지 않는다는 걸 알 수 있음.

import { useState, useRef } from "react";

function Counter() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const refCount = useRef(0);

  const incrementRef = () => {
    refCount.current += 1;
    console.log("Ref Count:", refCount.current);
  };

  const syncCounts = () => {
    setCount1(refCount.current);
    setCount2((prev) => prev + 1);
  };

  return (
    <>
      <h2>Counter Counter</h2>
      <p>Count 1: {count1}</p>
      <p>Count 2: {count2}</p>
      <button onClick={incrementRef}>useRef</button>
      <button onClick={syncCounts}>useState</button>
    </>
  );
}

export default Counter;
