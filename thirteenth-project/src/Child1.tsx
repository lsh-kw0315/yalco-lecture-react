/*
//props drilling을 하는 코드

import Child2 from "./Child2";
import type { DrillingProps } from "./types";
function Child1({ count, setCount }: DrillingProps) {
  return (
    <div>
      <h2>Child1</h2>
      <Child2 count={count} setCount={setCount} />
    </div>
  );
}

export default Child1;
*/
import Child2 from "./Child2";

function Child1() {
  return (
    <div>
      <h2>Child</h2>
      <Child2 />
    </div>
  );
}

export default Child1;
