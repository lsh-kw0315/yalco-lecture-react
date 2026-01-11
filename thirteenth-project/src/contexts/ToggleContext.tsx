import React, { createContext, useState } from "react";
import type { ToggleProps } from "../types";

const ToggleContext = createContext<ToggleProps | null>(null);

function ToggleProvider({ children }: { children: React.ReactNode }) {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => setIsOn((prev) => !prev);

  return <ToggleContext value={{ isOn, toggle }}>{children}</ToggleContext>;
}

export { ToggleContext, ToggleProvider };
