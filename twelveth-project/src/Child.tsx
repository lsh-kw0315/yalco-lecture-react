/*
import React from "react";

function Child({ active }: { active: boolean }) {
  console.log("Child rendered");
  return <p>Child: {active ? "Active" : "Not active"}</p>;
}

//export default Child;
export default React.memo(Child);
//해당 컴포넌트의 props가 변경된 경우가 아닌 경우 리렌더링되지 않도록 하는 방법이다. 이 경우 부모에서만 값이 바뀐 경우 리렌더링되지 않음
//이 정도 역시 리액트 컴파일러가 대신 해줄 수 있다고 한다.
*/

import React from "react";

function Child({
  active,
  onClick,
}: {
  active: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement> 
}) {
  console.log("Child rendered");

  //onClick에 담긴 것은 "로직"은 변하지 않았지만 함수는 "객체"라는 점이 중요하다.
  //즉, 리렌더링되는 경우 객체는 다시 생긴다 => 이 Child가 가졌던 onClick과 부모가 새로 내려주는 onClick은 다른 것이 된다.
  //부모의 리렌더링 결과 자식의 onClick은 지금 내려준 onClick과 달라졌기에 자식도 리렌더링한다는 말이다.
  
  return (
    <div>
      <p>Child: {active ? "Active" : "Not active"}</p>
      <button onClick={onClick}>Increase</button>
    </div>
  );
}

export default React.memo(Child);
