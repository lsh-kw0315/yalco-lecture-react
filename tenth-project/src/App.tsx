// import "./App.css";
// import ClassComp from "./ClassComp";
// import FuncComp from "./FuncComp";
// import { useState } from "react";

// const App = () => {
//   const [selected, setSelected] = useState("");

//   return (
//     <>
//       {["", "ClassComp", "FuncComp"].map((option) => (
//         <label key={option}>
//           <input
//             type="radio"
//             value={option}
//             checked={selected === option}
//             onChange={(e) => setSelected(e.target.value)}
//           />
//           {option || "None"}
//         </label>
//       ))}
//       {selected && (selected === "ClassComp" ? <ClassComp /> : <FuncComp />)}
//     </>
//   );
// };
// export default App;

// import "./App.css";
// import { useState, useEffect } from "react";

// const App = () => {
//   const [count1, setCount1] = useState(0);
//   const [count2, setCount2] = useState(0);

//   const handleIncrease = (
//     setter: React.Dispatch<React.SetStateAction<number>>
//   ) => {
//     setter((prev) => prev + 1);
//   };

//   useEffect(() => {
//     console.log(`C1: ${count1}, C2: ${count2}`);
//   }, [count1]);
//배열의 형태인 이유는 여러 개의 state를 추적하여 Effect가 실행되도록 하기 위해서임.

//   return (
//     <div>
//       <h2>Count1: {count1}</h2>
//       <button onClick={() => handleIncrease(setCount1)}>Count1++</button>

//       <h2>Count2: {count2}</h2>
//       <button onClick={() => handleIncrease(setCount2)}>Count2++</button>
//     </div>
//   );
// };

// export default App;

//=========================

// import "./App.css";
// import { useState, useEffect } from "react";

// interface Book {
//   id: number;
//   title: string;
//   author: string;
// }

// const App = () => {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     //마운트하는 시점에 API 요청을 해서 데이터를 받아옴
//     const fetchBooks = async () => {
//       try {
//         const response = await fetch("/data/books.json");
//         const data = await response.json();
//         setBooks(data);
//       } catch (error) {
//         console.error("Failed to fetch books:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBooks();
//   }, []);
//   //최초 1회 마운트 시에만 실행

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>Book List</h2>
//       <ul>
//         {books.map((book) => (
//           <li key={book.id}>
//             <strong>{book.title}</strong> by {book.author}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;

//====================

import "./App.css";
import { useState } from "react";
import Timer from "./Timer";

const App = () => {
  const [showTimer, setShowTimer] = useState(false);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={showTimer}
          onChange={(e) => setShowTimer(e.target.checked)}
        />
        Show Timer
      </label>
      {showTimer && <Timer />}
    </>
  );
};

export default App;
