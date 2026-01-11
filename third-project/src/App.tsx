import "./App.css";
import viteLogo from "../public/vite.svg";
import reactLogo from "./assets/react.svg";

//const viteLogoAlt = "Vite Logo";
console.log(viteLogo);
console.log(reactLogo);
function App() {
  const disableInput = false;

  const divStyle: React.CSSProperties = {
    backgroundColor: "lightblue",
    margin: "12px",
    padding: "20px",
    borderRadius: "8px",
  };

  const styleA: React.CSSProperties = {
    color: "darkred",
    fontWeight: "bold",
  };

  const styleB: React.CSSProperties = {
    color: "navy",
    textDecoration: "underline",
  };

  const isPrimary = false;

  //for, class는 JS에서 예약어이기에 이름 자체가 다름.
  return (
    <>
      <label
        htmlFor="username" //for
      >
        Username:
      </label>
      <input
        type="text" //type
        id="username" //id
        className="input-field" //class
        autoComplete="off" //autocomplete
        maxLength={20} //maxlength
        spellCheck={true} //spellcheck
        readOnly={false} //readonly
        tabIndex={0} //tabindex
        disabled={disableInput}
        placeholder={disableInput ? "(DISABLED)" : "Enter your name"}
      ></input>

      <span
        style={{
          fontWeight: "bold",
          fontStyle: "italic",
        }}
      >
        Bold & Italic
      </span>
      <div style={divStyle}>DIV1</div>
      <div
        style={{
          ...divStyle,
          backgroundColor: "lightgreen",
          color: "darkblue",
          fontWeight: "bold",
        }}
      >
        DIV2
      </div>

      <div style={isPrimary ? styleA : styleB}>Primary</div>

      <span
        style={{
          fontSize: isPrimary ? "1.5em" : "1em",
          opacity: isPrimary ? 1 : 0.5,
        }}
      >
        dynamic
      </span>
    </>
  );
}

export default App;
