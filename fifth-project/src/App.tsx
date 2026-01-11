import type React from "react";
import "./App.css";
import Button from "./Button";
import type { ChangeEvent } from "react";

function handleClick() {
  console.log("Event 1");
}

function App() {
  return (
    <>
      <button onClick={handleClick}>Button 1</button>
      <button
        onClick={() => {
          console.log("Event 2");
        }}
      >
        Button 2
      </button>

      <Button name={"Home"} />
      <Button name={"Store"} />
      <Button name={"Contact"} />

      <input
        onFocus={
          () => console.log("Focus")
          //입력창을 클릭
        }
        onBlur={
          () => console.log("Blur")
          //입력창 밖을 클릭
        }
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          console.log(e.target.value);
        }}
        onKeyDown={(e: React.KeyboardEvent) => {
          console.log(e.key, "DOWN");
          if (e.key === "Enter" && e.shiftKey) {
            console.log("Command!");
          }
        }}
        onKeyUp={(e: React.KeyboardEvent) => {
          console.log(e.key, "UP");
        }}
      />
    </>
  );
}

export default App;
