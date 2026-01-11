/*
import "./App.css";
import useCounter from "./hooks/useCounter";

//모든 훅은 컴포넌트 함수 내부에서 실행되어야 함.
//즉, 컴포넌트 파일 안에 훅이 있더라도 함수 외부에 있어서는 안됨.
const App = () => {
  const { count, increment, decrement } = useCounter(0);

  return (
    <>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </>
  );
};

export default App;
*/

/*
import "./App.css";
import useWindowSize from "./hooks/useWindowSize";

const App = () => {
  const { width, height } = useWindowSize();

  return (
    <>
      <h2>Window Size</h2>
      <p>Width: {width}</p>
      <p>Height: {height}</p>
    </>
  );
};

export default App;
*/

import "./App.css";
import { useFetch } from "./hooks/useFetch";
import type { Data } from "./type";

const App = () => {
  const {
    data,
    loading,
    error,
  }: {
    data: Data[] | undefined;
    loading: boolean | undefined;
    error: string | undefined;
  } = useFetch("http://localhost:3000/wrong");

  return (
    <>
      <h2>Book List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <ul>
          {data!.map((book) => (
            <li key={book.id}>
              <strong>{book.title} </strong>
              by {book.author}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
export default App;
