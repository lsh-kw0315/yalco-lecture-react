import "./App.css";
import { useReducer } from "react";
import { userReducer, init } from "./reducers/userReducer";
import data from "./data";
import { countReducer, initialState } from "./reducers/countReducer";

function App() {
  // const [name, setName] = useState("");
  // const [year, setYear] = useState(0);
  // const [warning, setWarning] = useState("");

  // const handleNameChange = (newName: string) => {
  //   const formattedName = newName.trim().toLowerCase();
  //   setName(formattedName);
  // };

  // const handleYearChange = (newYear: number) => {
  //   const age = new Date().getFullYear() - newYear;
  //   if (age < 18) {
  //     setWarning("Must be at least 18 yrs old!");
  //   } else {
  //     setWarning("");
  //     setYear(newYear);
  //   }
  // };

  const [state, dispatch] = useReducer(userReducer, data, init);
  //state는 "필요한 모든 state 값"이 모여있는 객체고, dispatch는 action의 type에 따라 setter를 구분해서 쓰는 함수다. (상태 패턴)

  const [countState, countDispatch] = useReducer(countReducer, initialState);

  const handleClick = (
    type: "INC" | "DEC",
    value: number,
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const { clientX: x, clientY: y } = e;
    countDispatch({
      type,
      payload: { value },
      meta: { x, y },
    });
  };

  //useReducer(a, b): a는 state setter 역할 메서드, b는 state 객체 초기 값
  //useReducer(a, b, c): a는 동일, c는 state 객체 초기화 함수, b는 c의 인자
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Enter name"
          //value={name}
          value={state.name}
          //onChange={(e) => handleNameChange(e.target.value)}
          onChange={(e) =>
            dispatch({ type: "SET_NAME", payload: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Enter birth year"
          //value={year}
          value={state.year}
          //onChange={(e) => handleYearChange(e.target.value as unknown as number)}
          onChange={(e) =>
            dispatch({
              type: "SET_YEAR",
              payload: e.target.value as unknown as number,
            })
          }
        />
        {state.warning && <p style={{ color: "red" }}> {state.warning}</p>}
        {/*warning && <p style={{ color: "red" }}>{warning}</p>*/}
        <p>
          Name: {/*name*/} {state.name}
        </p>
        <p>
          Year: {/*year*/} {state.year}
        </p>
      </div>
      <p>Count: {countState.count}</p>
      <button onClick={(e) => handleClick("INC", 1, e)}>+1</button>
      <button onClick={(e) => handleClick("INC", 2, e)}>+2</button>
      <button onClick={(e) => handleClick("DEC", 1, e)}>-1</button>
      <button onClick={(e) => handleClick("DEC", 2, e)}>-2</button>
    </>
  );
}

export default App;
