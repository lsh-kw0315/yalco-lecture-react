import "./App.css";

import Counter from "./Couter";
import { useRef } from "react";
const App = () => {
  const inputRef = useRef<HTMLButtonElement>(null);

  const handleFocus = () => {
    console.log(inputRef.current);
    inputRef.current!.focus();
  };

  /*
  언제 ref를 사용하는가?
DOM 요소에 접근할 때: 포커스, 텍스트 선택 영역 설정, 미디어 재생 제어 등.
애니메이션 구현: 명령형으로 애니메이션을 직접 트리거해야 할 때.
외부 라이브러리 연동: React 외부에서 관리되는 DOM 라이브러리를 사용할 때.
값 유지: 이전 state 값을 보관하거나, 리렌더링 없이 값을 유지하고 싶을 때.
  */
  return (
    <>
      <div>
        <input ref={inputRef} type="text" placeholder="Type..." />
        <button onClick={handleFocus}>Focus Input</button>
      </div>
      <Counter />
      <Counter />
    </>
  );
};

export default App;
