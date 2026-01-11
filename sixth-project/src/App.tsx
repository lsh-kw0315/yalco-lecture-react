import "./App.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  console.log(useState(0));
  //useState가 반환하는 setter는 리렌더링을 발생시킨다.

  const [isPinned, setPinned] = useState(false);

  const togglePinned = () => {
    //setPinned(!isPinned);
    setPinned((p) => !p);
    //람다식을 넣을 수도 있다. p는 이전 값 같은 것
  };

  const [todos, setTodos] = useState(["Learn React", "Build a project"]);

  const [newTodo, setNewTodo] = useState("");

  const addTodo = (newTodo: string) => {
    setTodos([...todos, newTodo]);
    setNewTodo("");
  };
  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  //state 변수 그 자체를 바꾸는 것은 좋은 방법은 아니다. 바뀌지도 않을 뿐더러...

  return (
    <>
      <h2>Count: {count}</h2>
      <button
        onClick={() =>
          //setCount(count + 1)
          setCount((c) => c + 1)
        }
      >
        +
      </button>
      <button
        onClick={() =>
          //setCount(count - 1)
          setCount((c) => c - 1)
        }
      >
        -
      </button>
      <br />
      <br />
      <button onClick={togglePinned}>{isPinned && "📌"} Pinn This!</button>
      <h3>Todo List</h3>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
      <p>Typing: {newTodo}</p>
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button onClick={() => addTodo(newTodo)}>Add New Task</button>
    </>
  );
}

export default App;
