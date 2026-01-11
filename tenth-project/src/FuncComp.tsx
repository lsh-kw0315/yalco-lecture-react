import { useState, useEffect } from "react";

const FuncComp = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    //빈 배열을 두 번째 인자로 쓰면 useEffect는 최초 1회만 실행
    console.log("1. Mounted");
    //빈 배열을 두 번째 인자로 썼을 때 return으로 등록해둔 함수는 unmount 시 실행
    return () => {
      console.log("3. Unmounted");
    };
  }, []);

  useEffect(() => {
    //state를 추적하도록 하면 useEffect는 state 변경 시마다 실행
    //마운트와 업데이트 동시 실행
    console.log("1. Mounted / 2. Updated");
  }, [count]);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  console.log("-- Rendering --");

  return (
    <div>
      <h2>Function Component</h2>
      <h3>Count: {count}</h3>
      <button onClick={handleIncrement}>Increase</button>
    </div>
  );
};

export default FuncComp;
