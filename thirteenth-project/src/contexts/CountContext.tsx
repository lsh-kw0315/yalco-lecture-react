import React, { createContext, useState } from "react";
import type { CountProps } from "../types";
const CountContext = createContext<CountProps | null>(null);

function CountProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  /*
  return <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  */

  //CountProvider 컴포넌트는 children을 가질 수 있고, value라는 props에 뭘 가질지 명시 가능
  //props가 변경되면 이 컴포넌트가 리렌더링 => children도 같이 리렌더링된다. 이 점을 주의하자.
  return <CountContext value={{ count, setCount }}>{children}</CountContext>;
}

export { CountContext, CountProvider };
