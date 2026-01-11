import "./App.css";
import Child from "./Child";
import { ClassComp, ArrowFuncComp, FuntionComp } from "./ComponentEx";

function Hello() {
  return <h1>Hello</h1>;
}

function App() {
  return (
    <>
      <Hello />
      <h2>World</h2>
      <Child />
      <ClassComp />
      <ArrowFuncComp />
      <FuntionComp />
    </>
  );
}

export default App;
