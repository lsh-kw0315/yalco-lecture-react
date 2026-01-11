import { useContext } from "react";
import Child4 from "./Child4";
import { ToggleContext } from "./contexts/ToggleContext";
import type { ToggleProps } from "./types";

function Child3() {
  const { isOn } = useContext(ToggleContext) as ToggleProps;

  return (
    <div>
      <h2>Child3</h2>
      <p>Toggle {isOn ? "On" : "Off"}</p>
      <Child4 />
    </div>
  );
}

export default Child3;
