/*
//props drilling을 하는 코드
import "./App.css";
import { useState } from "react";
import Child1 from "./Child1";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>App</h2>
      <Child1 count={count} setCount={setCount} />
    </div>
  );
}

export default App;
*/

import "./App.css";
import { CountProvider } from "./contexts/CountContext";
import { ToggleProvider } from "./contexts/ToggleContext";
import Child1 from "./Child1";
import Child3 from "./Child3";

//App에서 Provider를 공급
function App() {
  return (
    <>
      <h2>App</h2>
      <CountProvider>
        <Child1 />
      </CountProvider>
      <ToggleProvider>
        <Child3 />
      </ToggleProvider>
    </>
  );
}

export default App;
