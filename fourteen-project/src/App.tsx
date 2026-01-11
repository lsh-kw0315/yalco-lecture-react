// import "./App.css";
// import { Routes, Route, Link, useNavigate } from "react-router-dom";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// //하위 컴포넌트에서 Routes, Route, Link 사용

// function App() {
//   const navigate = useNavigate();

//   const navTo = (path: string) => {
//     navigate(path);
//   };
//   return (
//     <>

//       {/*Link를 써야 페이지 새로고침 없이 URL, 히스토리만 프로그래밍적으로 수정함.*/}
//       {/*a 태그를 쓸 경우 페이지 새로고침 발생 */}
//       <nav>
//         <Link to={"/"}>Home</Link>
//         <Link to={"/about"}>About</Link>
//         <Link to={"/contact"}>Contact</Link>
//       </nav>

//       {/* Link와 동일한 효과 */}
//       <button onClick={() => navTo("/")}>홈</button>
//       <button onClick={() => navTo("/about")}>어바웃</button>
//       <button onClick={() => navTo("/contact")}>컨택트</button>

//       {/* Routes로 Route를 묶어둠. path는 pages 아래의 파일의 path. Route로 지정한 것 중 하나만 렌더링 */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import "./App.css";
import { Routes, Route, useParams, useLocation } from "react-router-dom";
import React, { useEffect } from "react";

function Home() {
  const location = useLocation();
  //BrowserRouter가 제공하는 Location.Provider으로부터 location을 가져옴

  useEffect(() => {
    console.log("Location Object:", location);
    console.log("Current Path:", location.pathname);
  }, [location]);

  return <h1>Home Page</h1>;
}

function User() {
  const { id } = useParams();
  //동적 세그먼트를 가져올 수 있다. RenderRoute에 의해 생성되는 Route.Privoider에 matches 객체에 params에 동적 세그먼트를 넣어두는 거 같다.
  const location = useLocation();

  useEffect(() => {
    console.log("Current Path:", location.pathname);
    console.log("URL Parameter (id):", id);
  }, [id, location]);

  return <h1>User ID: {id}</h1>;
}

function Search() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get("keyword");

  //location provider의 location 객체 내부 search 속성에 쿼리 스트링 존재

  useEffect(() => {
    console.log("Current Path:", location.pathname);
    console.log("Query Parameter (keyword):", keyword);
  }, [keyword, location]);

  return <h1>Search Keyword: {keyword}</h1>;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* :id 는 동적 세그먼트다. Express에서 보던 거랑 비슷 */}
      <Route path="/user/:id" element={<User />} />
      <Route path="/search" element={<Search />} />
    </Routes>
  );
}

export default App;
