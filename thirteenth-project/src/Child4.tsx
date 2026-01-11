import { useContext } from "react";
import { ToggleContext } from "./contexts/ToggleContext";
import type { ToggleProps } from "./types";
function Child4() {
  const { toggle }  = useContext(ToggleContext) as ToggleProps;

  return (
    <div>
      <h2>Child4</h2>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default Child4;
