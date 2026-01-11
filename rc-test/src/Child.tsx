/*
//리액트 컴파일러가 있으면 React.memo를 쓰지 않아도 props에 영향을 주지 않는 부모의 리렌더링에 영향을 받지 않게 된다.
function Child({ active }: { active: boolean }) {
  console.log("Child rendered");
  return <p>Child: {active ? "Active" : "Not active"}</p>;
}

export default Child;
*/

import React from "react";

//리액트 컴파일러가 있으면 부모가 useCallback을 써서 props에 함수를 전달하지 않아도 알아서 변하지 않는 함수 객체를 만들어서 props로 내린다.
function Child({
  active,
  onClick,
}: {
  active: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) {
  console.log("Child rendered");

  return (
    <div>
      <p>Child: {active ? "Active" : "Not active"}</p>
      <button onClick={onClick}>Increase</button>
    </div>
  );
}

export default React.memo(Child);
