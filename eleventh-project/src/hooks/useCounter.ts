import { useState } from "react";

//hook과 자바스크립트 모듈의 차이점: 모듈은 훅을 못 쓰지만, hook은 다른 hook을 쓸 수 있다.
//또, hook을 만들 때는 use...로 시작하게 이름을 지어야 한다.
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => prev - 1);
  };

  return { count, increment, decrement };
}

export default useCounter;
